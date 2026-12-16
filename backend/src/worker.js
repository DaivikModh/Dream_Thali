const { createHonoApp } = require("./honoApp");

const app = createHonoApp();

export default {
  fetch(request, env, ctx) {
    return app.fetch(request, env, ctx);
  },
};
