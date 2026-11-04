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

const UrlsPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Shorten your URL</CardTitle>
          <CardDescription>
            Paste your long URL below and create a short link instantly.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form>
            <div className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label htmlFor="originalUrl">Original URL</Label>
                <Input
                  id="originalUrl"
                  name="originalUrl"
                  type="url"
                  placeholder="https://example.com/your-long-url"
                  required
                />
              </div>
            </div>

            <CardFooter className="mt-5 px-0">
              <Button type="submit" className="w-full">
                Shorten URL
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default UrlsPage;