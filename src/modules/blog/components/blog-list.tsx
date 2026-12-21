"use client";

import { useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import type { Post } from "@prisma/client";
import { ROUTES } from "@/constants";
import { SearchInput } from "@/modules/shared/components";
import { formatDate } from "@/modules/shared/utils/format-date";
import { PostCard } from "./post-card";

interface BlogListProps {
  posts: Post[];
  total: number;
  search?: string;
}

export const BlogList = ({
  posts,
  total,
  search,
}: BlogListProps): ReactElement => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState(search ?? "");

  const handleSearch = (value: string) => {
    const query = value.trim();
    router.push(
      query ? `${ROUTES.BLOG}?search=${encodeURIComponent(query)}` : ROUTES.BLOG
    );
  };

  return (
    <div className="relative flex w-full flex-col gap-5 p-5 pb-25">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">Blog</h1>
        <p className="text-body text-sm">Descubre el mundo de la perfumería</p>
      </div>

      <SearchInput
        placeholder="Buscar artículos..."
        value={searchValue}
        onValueChange={setSearchValue}
        onSearch={handleSearch}
      />

      <p className="text-body text-sm">
        {total} {total === 1 ? "artículo" : "artículos"}
        {search ? ` para "${search}"` : ""}
      </p>

      {posts.length > 0 && (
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
      )}

      {posts.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-body text-sm">
            {search
              ? `No encontramos artículos para "${search}".`
              : "No hay artículos publicados todavía."}
          </p>
        </div>
      )}
    </div>
  );
};
