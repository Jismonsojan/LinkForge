import { useEffect, useState } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import {
  Copy,
  Edit2Icon,
  ExternalLink,
  TrashIcon,
} from "lucide-react";

import {
  getMyUrls,
  updateShortUrl,
  deleteShortUrl,
} from "@/lib/api";

const MyUrlsPage = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  // Fetch user's URLs
  const fetchMyUrls = async () => {
    try {
      setError("");

      const response = await getMyUrls();

      setUrls(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to fetch your URLs"
      );
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadUrls = async () => {
      try {
        const response = await getMyUrls();

        if (!ignore) {
          setUrls(response.data);
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error.response?.data?.message ||
              "Failed to fetch your URLs"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadUrls();

    return () => {
      ignore = true;
    };
  }, []);

  // Copy short URL
  const handleCopy = async (shortUrl, id) => {
    try {
      await navigator.clipboard.writeText(shortUrl);

      setCopiedId(id);

      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      setError("Failed to copy URL");
    }
  };

  // Update URL
  const handleUpdate = async (url) => {
    const newOriginalUrl = window.prompt(
      "Enter the new destination URL:",
      url.originalUrl
    );

    // User cancelled
    if (newOriginalUrl === null) return;

    const trimmedUrl = newOriginalUrl.trim();

    if (!trimmedUrl) {
      setError("URL cannot be empty");
      return;
    }

    if (trimmedUrl === url.originalUrl) {
      return;
    }

    try {
      setError("");
      setActionLoading(url._id);

      await updateShortUrl({
        shortCode: url.shortCode,
        originalUrl: trimmedUrl,
      });

      await fetchMyUrls();

      alert("URL updated successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update URL"
      );
    } finally {
      setActionLoading(null);
    }
  };

  // Delete URL
  const handleDelete = async (url) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${url.shortUrl}?`
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setActionLoading(url._id);

      await deleteShortUrl({
        shortCode: url.shortCode,
      });

      await fetchMyUrls();

      alert("URL deleted successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to delete URL"
      );
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading your URLs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            My URLs
          </h1>

          <p className="text-sm text-gray-500">
            Manage and track all your shortened URLs.
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
          <Table>
            <TableCaption>
              Your shortened URLs.
            </TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Original URL</TableHead>
                <TableHead>Short URL</TableHead>
                <TableHead>Clicks</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {urls.length > 0 ? (
                urls.map((url, index) => (
                  <TableRow key={url._id}>

                    <TableCell>
                      {index + 1}
                    </TableCell>

                    {/* Original URL */}
                    <TableCell>
                      <a
                        href={url.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block max-w-[200px] truncate text-gray-600 hover:underline"
                        title={url.originalUrl}
                      >
                        {url.originalUrl}
                      </a>
                    </TableCell>

                    {/* Short URL */}
                    <TableCell>
                      <a
                        href={url.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:underline"
                      >
                        {url.shortUrl}
                      </a>
                    </TableCell>

                    {/* Clicks */}
                    <TableCell>
                      <span className="rounded-md bg-gray-100 px-2 py-1 text-sm">
                        {url.clicks}
                      </span>
                    </TableCell>

                    {/* Created Date */}
                    <TableCell className="text-gray-500">
                      {new Date(url.createdAt).toLocaleDateString()}
                    </TableCell>

                    {/* Actions */}
                    <TableCell>
                      <div className="flex justify-end gap-2">

                        {/* Copy */}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleCopy(url.shortUrl, url._id)
                          }
                        >
                          <Copy className="mr-1 h-4 w-4" />

                          {copiedId === url._id
                            ? "Copied!"
                            : "Copy"}
                        </Button>

                        {/* Edit */}
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={actionLoading === url._id}
                          onClick={() => handleUpdate(url)}
                        >
                          <Edit2Icon className="mr-1 h-4 w-4" />

                          {actionLoading === url._id
                            ? "Updating..."
                            : "Edit"}
                        </Button>

                        {/* Delete */}
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={actionLoading === url._id}
                          onClick={() => handleDelete(url)}
                        >
                          <TrashIcon className="mr-1 h-4 w-4" />

                          {actionLoading === url._id
                            ? "Processing..."
                            : "Delete"}
                        </Button>

                        {/* Open */}
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                        >
                          <a
                            href={url.shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open short URL"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>

                      </div>
                    </TableCell>

                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-gray-500"
                  >
                    You haven't created any short URLs yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500">
          Showing {urls.length} URLs
        </p>

      </div>
    </div>
  );
};

export default MyUrlsPage;