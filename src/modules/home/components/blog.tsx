"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import type { Post } from "@prisma/client";
import { ROUTES } from "@/constants";
import { formatDate } from "@/modules/shared/utils/format-date";
import { PostCard } from "@/modules/blog/components/post-card";

interface BlogProps {
  posts: Post[];
}

export const Blog = ({ posts }: BlogProps): ReactElement => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Nuestro Blog</h2>
        <Link href={ROUTES.BLOG} className="text-body cursor-pointer text-sm">
          Ver todos
        </Link>
      </div>

      <div className="flex flex-col gap-5">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            image={post.image ?? ""}
            title={post.title}
            date={formatDate(post.createdAt)}
            excerpt={post.excerpt ?? ""}
            href={`${ROUTES.BLOG}/${post.slug}`}
          />
        ))}
      </div>
    </div>
  );
};
