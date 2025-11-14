import request from "supertest";
import app from "../server.js";

describe("POST /data/search", () => {
  it("should return user when forename exists", async () => {
    const res = await request(app)
      .post("/data/search")
      .set("Content-Type", "application/json")
      .send({ forename: "Roy" });

    expect(res.statusCode).toBe(200);
    expect(res.body[0]).toHaveProperty("surname", "Fielding");
  });

  it("should return 404 when user not found", async () => {
    const res = await request(app)
      .post("/data/search")
      .set("Content-Type", "application/json")
      .send({ forename: "Nonexistent" });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error", "User not found");
  });

  it("should return 415 if wrong content type", async () => {
    const res = await request(app)
      .post("/data/search")
      .set("Content-Type", "text/plain")
      .send("forename=Roy");

    expect(res.statusCode).toBe(415);
  });
});
