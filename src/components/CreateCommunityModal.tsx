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

const footerButtonShapeClassName =
  "box-border inline-flex h-8 min-w-20 items-center justify-center rounded-full border border-solid bg-clip-border px-4 text-sm leading-none font-bold shadow-none active:translate-y-0";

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
      <DialogContent
        className="light-surface gap-0 overflow-hidden rounded-xs p-0 shadow-md sm:max-w-[480px] [&>button]:light-surface-close"
        showCloseButton={!isLoading}
      >
        <DialogHeader className="border-b border-gray-200 bg-white px-4 py-4 text-left">
          <DialogTitle className="text-base font-medium text-gray-900">
            创建社区
          </DialogTitle>
          <DialogDescription className="light-surface-muted text-sm">
            社区名称创建后无法修改，包括大小写。
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-6 bg-white px-4 py-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label
              htmlFor="community-name"
              className="font-medium text-gray-900"
            >
              名称
            </Label>
            <div className="relative">
              <span className="light-surface-muted pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm">
                r/
              </span>
              <Input
                id="community-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="社区名称"
                maxLength={21}
                disabled={isLoading}
                className="light-surface-input pl-7"
                aria-invalid={Boolean(error && !name.trim())}
              />
            </div>
            <p className="light-surface-muted text-xs">
              3–21 个字符，仅字母、数字和下划线。
            </p>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="community-description"
              className="font-medium text-gray-900"
            >
              描述{" "}
              <span className="light-surface-muted font-normal">（可选）</span>
            </Label>
            <Textarea
              id="community-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="社区描述（可选）"
              maxLength={100}
              disabled={isLoading}
              className="light-surface-input min-h-[120px] resize-y"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <DialogFooter className="flex-row items-center justify-end gap-2">
            <DialogClose asChild>
              <Button
                type="button"
                size="sm"
                className={`${footerButtonShapeClassName} light-surface-btn-secondary`}
                disabled={isLoading}
              >
                取消
              </Button>
            </DialogClose>
            <Button
              type="submit"
              size="sm"
              className={`${footerButtonShapeClassName} light-surface-btn-primary`}
              disabled={isLoading}
            >
              {isLoading ? "创建中..." : "创建社区"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateCommunityModal;
