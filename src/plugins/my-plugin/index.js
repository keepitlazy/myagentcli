// plugins/my-plugin/index.js

export function register({ register }) {
  register("hello", (ctx) => {
    ctx.logger.log("Hello from plugin 🚀");
  });
}