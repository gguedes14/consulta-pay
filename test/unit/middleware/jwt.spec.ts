import { Request, Response, NextFunction } from "express";
import { sign } from "jsonwebtoken";
import { JwtAuthenticate } from "../../../src/middleware/jwt";

const SECRET = "x".repeat(32);

function makeResponse() {
  const send = jest.fn();
  const status = jest.fn().mockReturnValue({ send });
  return { res: { status } as unknown as Response, status, send };
}

function makeRequest(authorization?: string) {
  return { headers: { authorization } } as Request;
}

describe("JwtAuthenticate", () => {
  const next: NextFunction = jest.fn();

  beforeEach(() => {
    process.env.JWT_TOKEN = SECRET;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should return 401 when header is missing", () => {
    const { res, status, send } = makeResponse();

    JwtAuthenticate(makeRequest(), res, next);

    expect(status).toHaveBeenCalledWith(401);
    expect(send).toHaveBeenCalledWith("Access token not found");
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 401 when token is invalid", () => {
    const { res, status, send } = makeResponse();

    JwtAuthenticate(makeRequest("Bearer invalid.token.here"), res, next);

    expect(status).toHaveBeenCalledWith(401);
    expect(send).toHaveBeenCalledWith("Unauthorized");
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 401 when token is signed with another secret", () => {
    const { res, status } = makeResponse();
    const token = sign({ id: "1" }, "another-secret-with-32-characters!!");

    JwtAuthenticate(makeRequest(`Bearer ${token}`), res, next);

    expect(status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test("should return 401 when token is expired", () => {
    const { res, status } = makeResponse();
    const token = sign({ id: "1" }, SECRET, { expiresIn: -10 });

    JwtAuthenticate(makeRequest(`Bearer ${token}`), res, next);

    expect(status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test("should call next when token is valid", () => {
    const { res, status } = makeResponse();
    const token = sign({ id: "1" }, SECRET, { expiresIn: 60 });

    JwtAuthenticate(makeRequest(`Bearer ${token}`), res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(status).not.toHaveBeenCalled();
  });

  test("should return 401 when JWT_TOKEN is not defined", () => {
    delete process.env.JWT_TOKEN;
    const { res, status, send } = makeResponse();
    const token = sign({ id: "1" }, SECRET, { expiresIn: 60 });

    JwtAuthenticate(makeRequest(`Bearer ${token}`), res, next);

    expect(status).toHaveBeenCalledWith(401);
    expect(send).toHaveBeenCalledWith("Unauthorized");
    expect(next).not.toHaveBeenCalled();
  });
});
