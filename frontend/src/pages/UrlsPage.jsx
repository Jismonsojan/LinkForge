import { useState } from "react";

import { Button } from "../Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../Components/ui/card";

import { Input } from "../Components/ui/input";
import { Label } from "../Components/ui/label";

import { createShortUrl } from "@/lib/api";

const UrlsPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const [existingShortUrl, setExistingShortUrl] = useState("");

  // Handle URL form submission
  const handleUrlSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setShortUrl("");
    setExistingShortUrl("");

    try {
      setLoading(true);

      const response = await createShortUrl({
        originalUrl: originalUrl.trim(),
      });

      // Check if URL already exists
      if (response.alreadyExists) {
        setExistingShortUrl(response.data.shortUrl);
        setOriginalUrl("");
        return;
      }

      // New URL created successfully
      setShortUrl(response.data.shortUrl);
      setOriginalUrl("");

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg">

        <CardHeader>
          <CardTitle className="text-2xl">
            Shorten your URL
          </CardTitle>

          <CardDescription>
            Paste your long URL below and create a short link instantly.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleUrlSubmit}>
            <div className="flex flex-col gap-5">

              {/* Original URL */}
              <div className="grid gap-2">
                <Label htmlFor="originalUrl">
                  Original URL
                </Label>

                <Input
                  id="originalUrl"
                  name="originalUrl"
                  type="url"
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  placeholder="https://example.com/your-long-url"
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <p className="text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Existing URL */}
              {existingShortUrl && (
                <div className="rounded-md border border-yellow-300 bg-yellow-50 p-3">
                  <p className="mb-3 text-sm font-medium text-yellow-800">
                    You have already shortened this URL!
                  </p>

                  <a
                    href={existingShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-md bg-black px-4 py-2 text-sm text-white"
                  >
                    View Existing URL
                  </a>
                </div>
              )}

              {/* Newly Created URL */}
              {shortUrl && (
                <div className="rounded-md border border-green-300 bg-green-50 p-3">
                  <p className="mb-2 text-sm font-medium text-green-800">
                    Your URL has been shortened successfully!
                  </p>

                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-blue-600 underline"
                  >
                    {shortUrl}
                  </a>
                </div>
              )}

            </div>

            <CardFooter className="mt-5 px-0">
              <Button
                type="submit"
                className="w-full"
                disabled={loading || !originalUrl.trim()}
              >
                {loading ? "Creating..." : "Shorten URL"}
              </Button>
            </CardFooter>

          </form>
        </CardContent>

      </Card>
    </div>
  );
};

export default UrlsPage;