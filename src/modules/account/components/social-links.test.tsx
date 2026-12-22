import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SOCIAL_LINKS } from "@/constants";
import { SocialLinks } from "./social-links";

describe("SocialLinks", () => {
  it("renders every configured external social link", () => {
    render(<SocialLinks />);

    expect(screen.getAllByRole("link")).toHaveLength(SOCIAL_LINKS.length);

    for (const socialLink of SOCIAL_LINKS) {
      const link = screen.getByRole("link", { name: socialLink.label });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
