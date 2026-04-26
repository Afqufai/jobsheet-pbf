import fetcher from "@/utils/swr/fetcher";
import { describe, it, expect, jest } from "@jest/globals";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ success: true }),
  })
);

describe("SWR Fetcher", () => {
  it("should call fetch with the correct URL and return json", async () => {
    const url = "https://api.example.com/data";
    const data = await fetcher(url);

    expect(global.fetch).toHaveBeenCalledWith(url);
    expect(data).toEqual({ success: true });
  });
});
