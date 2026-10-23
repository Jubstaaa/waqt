export default {
  async fetch() {
    return Response.redirect("https://waqt.haccoo.dev/", 307);
  },
} satisfies ExportedHandler;
