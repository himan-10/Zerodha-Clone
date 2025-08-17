import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Herosection from "../landing_page/Home/Herosection"; // fixed path & name

describe("Herosection Component", () => {
  test("renders hero image", () => {
    render(<Herosection />);
    const heroImage = screen.getByAltText("hero section"); // matches component exactly
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/image/homeHero.png");
  });
});
