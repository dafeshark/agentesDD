import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { CourseDTO } from "@/lib/types";
import { CourseCard } from "../CourseCard";
import { CourseGrid } from "../CourseGrid";
import { Pagination } from "../Pagination";

const course = (over: Partial<CourseDTO> = {}): CourseDTO => ({
  id: "1", title: "Curso de React", slug: "curso-react", description: "Aprende React",
  imageUrl: null, level: "intermediate", language: "es", priceCents: 4999, rating: 4.5,
  ratingCount: 12, enrollmentCount: 100, instructorName: "Ana Pérez",
  category: { id: "k", name: "Desarrollo", slug: "dev" }, createdAt: "2024-01-01T00:00:00.000Z",
  ...over,
});

describe("CourseCard", () => {
  it("shows title, instructor, level, price and link", () => {
    render(<CourseCard course={course()} />);
    const link = screen.getByRole("link", { name: "Curso de React" });
    expect(link).toHaveAttribute("href", "/courses/curso-react");
    expect(screen.getByText("Ana Pérez")).toBeInTheDocument();
    expect(screen.getByText("Intermedio")).toBeInTheDocument();
    expect(screen.getByText("Español")).toBeInTheDocument();
    expect(screen.getByText(/49,99/)).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("shows Gratis for free courses", () => {
    render(<CourseCard course={course({ priceCents: 0 })} />);
    expect(screen.getByText("Gratis")).toBeInTheDocument();
  });

  it("renders image when imageUrl is given", () => {
    const { container } = render(<CourseCard course={course({ imageUrl: "http://x/y.png" })} />);
    expect(container.querySelector("img")).toHaveAttribute("src", "http://x/y.png");
  });
});

describe("CourseGrid", () => {
  it("shows empty state", () => {
    render(<CourseGrid courses={[]} />);
    expect(screen.getByText("No se encontraron cursos")).toBeInTheDocument();
  });
  it("renders one card per course", () => {
    render(<CourseGrid courses={[course(), course({ id: "2", title: "Otro", slug: "otro" })]} />);
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.queryByText("No se encontraron cursos")).not.toBeInTheDocument();
  });
});

describe("Pagination", () => {
  it("renders nothing with a single page", () => {
    const { container } = render(<Pagination page={1} pageSize={12} total={12} params={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders nothing when there are no results", () => {
    const { container } = render(<Pagination page={1} pageSize={12} total={0} params={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("keeps filters in links and marks current page", () => {
    render(<Pagination page={2} pageSize={10} total={35} params={{ q: "js", level: "beginner", page: "2" }} />);
    expect(screen.getByRole("navigation", { name: "Paginación" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Página 3" })).toHaveAttribute(
      "href", "/courses?q=js&level=beginner&page=3");
    expect(screen.getByRole("link", { name: "Página 1" })).toHaveAttribute(
      "href", "/courses?q=js&level=beginner");
    expect(screen.getByRole("link", { name: "Página 2" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Anterior" })).toHaveAttribute("href", "/courses?q=js&level=beginner");
    expect(screen.getByRole("link", { name: "Siguiente" })).toHaveAttribute(
      "href", "/courses?q=js&level=beginner&page=3");
  });

  it("disables previous on first and next on last page", () => {
    const { rerender } = render(<Pagination page={1} pageSize={10} total={30} params={{}} />);
    expect(screen.queryByRole("link", { name: "Anterior" })).not.toBeInTheDocument();
    expect(screen.getByText("Anterior")).toHaveAttribute("aria-disabled", "true");
    rerender(<Pagination page={3} pageSize={10} total={30} params={{}} />);
    expect(screen.queryByRole("link", { name: "Siguiente" })).not.toBeInTheDocument();
  });

  it("uses a custom basePath", () => {
    render(<Pagination page={1} pageSize={10} total={30} params={{}} basePath="/x" />);
    expect(screen.getByRole("link", { name: "Página 2" })).toHaveAttribute("href", "/x?page=2");
  });
});
