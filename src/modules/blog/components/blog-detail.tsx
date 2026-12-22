import type { ReactElement } from "react";
import Image from "next/image";
import type { Post } from "@prisma/client";
import { BackButton } from "@/modules/shared/components";
import { Breadcrumbs } from "@/modules/shared/components/navigation/breadcrumbs";
import { formatDate } from "@/modules/shared/utils/format-date";

interface BlogDetailProps {
  post: Post;
}

export const BlogDetail = ({ post }: BlogDetailProps): ReactElement => {
  return (
    <article className="relative flex w-full flex-col pb-25">
      <div className="flex items-center gap-3 p-5">
        <BackButton />
        <p className="text-base font-semibold text-white">Artículo</p>
      </div>

      <div className="px-5 pb-2">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <div className="flex flex-col gap-5">
        {post.image && (
          <div className="relative h-56 w-full overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="flex flex-col gap-4 px-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl leading-snug font-bold text-white">
              {post.title}
            </h1>
            <time
              className="text-body text-sm italic"
              dateTime={post.createdAt.toISOString()}
            >
              {formatDate(post.createdAt)}
            </time>
          </div>

          {post.excerpt && (
            <p className="text-body border-l-2 border-white/20 pl-3 text-sm font-medium italic">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-col gap-3">
            {post.content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-body text-sm leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
