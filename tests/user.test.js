const request = require("supertest");
const app = require("../src/app");
const User = require("../src/model/user");
const { userOneId, userOne, setUpDatabase } = require("./fixture/db");

beforeEach(setUpDatabase);

test("should creat a new user", async () => {
  const response = await request(app)
    .post("/users")
    .send({
      name: "kola",
      email: "aramjay29@gmail.com",
      password: "Aramiss563@",
    })
    .expect(201);

  // Assert that the database was change correctly
  const user = await User.findById(response.body.user._id);
  // const user = await User.findById(userOneId);
  expect(user).not.toBeNull();
  expect(user.password).not.toBe("Aramiss563@");
  // Assertion about the response
  expect(response.body).toMatchObject({
    user: {
      name: "kola",
      email: "aramjay29@gmail.com",
    },
    token: user.tokens[0].token,
  });
  expect(response.body.user.password).toBeUndefined();
});

test("should login existing user", async () => {
  const response = await request(app)
    .post("/users/login")
    .send({
      email: userOne.email,
      password: userOne.password,
    })
    .expect(200);
  const user = await User.findById(userOneId);
  expect(response.body.token).toBe(user.tokens[1].token);
});

test("should login nonexisting user", async () => {
  await request(app)
    .post("/users/login")
    .send({
      email: "aramjay29@gmail.com",
      password: "Aramiss563@",
    })
    .expect(400);
});

test("should get user profile", async () => {
  await request(app)
    .get("/users/me")
    .set("Authorization", `Bearer ${userOne.tokens[0].token}`)
    .send()
    .expect(200);
});

test("should not get user profile", async () => {
  await request(app).get("/users/me").send().expect(401);
});

test("should delete user", async () => {
  await request(app)
    .delete("/users/me")
    .set("Authorization", `Bearer ${userOne.tokens[0].token}`)
    .send()
    .expect(200);
  const user = await User.findById(userOneId);
  expect(user).toBeNull();
});

test("should not delete accout for unauthenticated user", async () => {
  await request(app).delete("/users/me").send().expect(401);
});

test("should upload avatar image", async () => {
  await request(app)
    .post("/users/me/avatar")
    .set("Authorization", `Bearer ${userOne.tokens[0].token}`)
    .attach("avatar", "tests/fixture/profile.jpg")
    .expect(200);
  const user = await User.findById(userOneId);
  expect(user.avatar).toEqual(expect.any(Buffer));
});

test("should update valid userfileds", async () => {
  await request(app)
    .patch("/users/me")
    .set("Authorization", `Bearer ${userOne.tokens[0].token}`)
    .send({
      name: "sule",
    })
    .expect(200);
  const user = await User.findById(userOneId);
  expect(user.name).toEqual("sule");
});

test("should not update invalid fileds", async () => {
  await request(app)
    .patch("/users/me")
    .set("Authorization", `Bearer ${userOne.tokens[0].token}`)
    .send({
      location: "lagos",
    })
    .expect(400);
});
