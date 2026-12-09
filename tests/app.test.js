const { setupStrapi, cleanupStrapi } = require("./helpers/strapi.js");

let strapi;

beforeAll(async () => {
  strapi = await setupStrapi();
});

afterAll(async () => {
  await cleanupStrapi();
});

it("strapi is defined", () => {
  expect(strapi).toBeUndefined();
});
