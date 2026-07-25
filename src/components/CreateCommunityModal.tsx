import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

interface CreateCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateCommunityModal = ({
  isOpen,
  onClose,
}: CreateCommunityModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const createSubreddit = useMutation(api.subreddit.create);

  const resetForm = () => {
    setName("");
    setDescription("");
    setError("");
    setIsLoading(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      if (isLoading) return;
      resetForm();
      onClose();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const communityName = name.trim();
    const communityDescription = description.trim();

    if (!communityName) {
      setError("请输入社区名称。");
      return;
    }

    if (communityName.length < 3 || communityName.length > 21) {
      setError("社区名称长度需为 3 到 21 个字符。");
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(communityName)) {
      setError("社区名称只能包含字母、数字和下划线。");
      return;
    }

    setIsLoading(true);
    try {
      await createSubreddit({
        name: communityName,
        description: communityDescription || undefined,
      });
      resetForm();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "创建社区时出错，请稍后重试。",
      );
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px]" showCloseButton={!isLoading}>
        <DialogHeader>
          <DialogTitle>创建社区</DialogTitle>
          <DialogDescription>
            社区名称创建后无法修改，包括大小写。
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="community-name">名称</Label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                r/
              </span>
              <Input
                id="community-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="社区名称"
                maxLength={21}
                disabled={isLoading}
                className="pl-7"
                aria-invalid={Boolean(error && !name.trim())}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              3–21 个字符，仅字母、数字和下划线。
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="community-description">
              描述{" "}
              <span className="font-normal text-muted-foreground">（可选）</span>
            </Label>
            <Textarea
              id="community-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="社区描述（可选）"
              maxLength={100}
              disabled={isLoading}
              className="min-h-[120px] resize-y"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          <DialogFooter>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                取消
              </Button>
            </DialogClose>
            <Button type="submit" size="sm" disabled={isLoading}>
              {isLoading ? "创建中..." : "创建社区"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCommunityModal;
