import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { FaImage } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { Button } from "../components/ui/button";
import { cn } from "../lib/utils";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

const SubmitPage = () => {
  const { subredditName } = useParams<{ subredditName: string }>();
  const navigate = useNavigate();
  const subreddit = useQuery(
    api.subreddit.get,
    subredditName ? { name: subredditName } : "skip",
  );

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createPost = useMutation(api.posts.create);
  const generateUploadUrl = useMutation(api.image.generateUploadUrl);

  const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setError("图片大小不能超过 5MB。");
      return;
    }

    setError("");
    setSelectedImage(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle) {
      setError("请输入标题。");
      return;
    }

    if (!subreddit) {
      setError("社区仍在加载，或该社区不存在。");
      return;
    }

    setIsSubmitting(true);
    try {
      let storageId: Id<"_storage"> | undefined;

      if (selectedImage) {
        const uploadUrl = await generateUploadUrl({});
        const uploadResult = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": selectedImage.type },
          body: selectedImage,
        });

        if (!uploadResult.ok) {
          throw new Error("图片上传失败。");
        }

        const uploadJson = (await uploadResult.json()) as {
          storageId: Id<"_storage">;
        };
        storageId = uploadJson.storageId;
      }

      const postId = await createPost({
        title: trimmedTitle,
        body: trimmedBody || undefined,
        subredditId: subreddit._id,
        storageId,
      });
      navigate(`/post/${postId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "创建帖子失败，请重试。");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (subreddit === undefined) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-[640px] surface p-5">
          <h1 className="m-0 text-base font-semibold text-text">加载中...</h1>
        </div>
      </div>
    );
  }

  if (subreddit === null) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-[640px] surface px-6 py-12 text-center">
          <h1 className="m-0 mb-2 text-xl font-semibold text-text">
            未找到社区
          </h1>
          <p className="m-0 text-sm text-text-subtle">
            社区 r/{subredditName} 不存在。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-[640px] surface p-5 sm:p-6">
        <h1 className="m-0 mb-1 text-lg font-semibold text-text">发帖</h1>
        <p className="mb-5 text-sm text-text-faint">r/{subreddit.name}</p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="标题"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-sm border border-border bg-surface-1 px-3.5 py-3 text-base font-medium text-text transition-[border-color] duration-160 placeholder:text-text-faint focus:border-ring focus:outline-none disabled:opacity-60"
            maxLength={300}
            disabled={isSubmitting}
          />

          <div className="rounded-sm border border-border bg-surface-1 p-3.5">
            <label
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border bg-surface-2 px-3 py-2 text-sm text-text-muted transition-colors hover:bg-surface-3",
                isSubmitting && "pointer-events-none opacity-60",
              )}
            >
              <FaImage className="text-base text-text-subtle" />
              上传图片
              <input
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
                disabled={isSubmitting}
              />
            </label>
            {imagePreview && (
              <div className="relative mt-3 inline-block h-[260px] w-full max-w-[480px] overflow-hidden">
                <img
                  src={imagePreview}
                  alt="图片预览"
                  className="size-full rounded-sm border border-border object-contain bg-surface-2"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 size-7 rounded-sm bg-foreground/80 text-surface-1 hover:bg-foreground hover:text-surface-1"
                  aria-label="移除图片"
                  onClick={handleRemoveImage}
                  disabled={isSubmitting}
                >
                  <IoMdClose />
                </Button>
              </div>
            )}
          </div>

          <textarea
            placeholder="正文（可选）"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            className="min-h-[180px] w-full resize-y rounded-sm border border-border bg-surface-1 px-3.5 py-3 text-sm text-text transition-[border-color] duration-160 placeholder:text-text-faint focus:border-ring focus:outline-none disabled:opacity-60"
            disabled={isSubmitting}
          />
          {error && (
            <div className="text-sm leading-snug text-danger">{error}</div>
          )}
          <div className="mt-2 flex justify-end gap-2">
            <Button
              type="button"
              onClick={() => navigate(`/r/${subreddit.name}`)}
              variant="outline"
              className="rounded-sm font-semibold"
              disabled={isSubmitting}
            >
              取消
            </Button>
            <Button
              type="submit"
              className="rounded-sm bg-primary font-semibold text-primary-foreground hover:bg-accent-hover"
              disabled={isSubmitting || !title.trim()}
            >
              {isSubmitting ? "发布中..." : "发布"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitPage;
