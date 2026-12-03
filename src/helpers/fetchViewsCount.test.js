import { fetchViewsCount } from "./fetchViewsCount";

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

describe("fetchViewsCount", () => {
  it("returns null when the response has no view statistics", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [{ statistics: undefined }],
      }),
    });

    await expect(fetchViewsCount("video-id")).resolves.toBeNull();
  });

  it("returns the view count when the API includes it", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [{ statistics: { viewCount: "1200" } }],
      }),
    });

    await expect(fetchViewsCount("video-id")).resolves.toBe("1200");
  });

  it("throws the API error instead of reading an absent video", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({
        error: { message: "Quota exceeded" },
      }),
    });

    await expect(fetchViewsCount("video-id")).rejects.toThrow("Quota exceeded");
  });
});
