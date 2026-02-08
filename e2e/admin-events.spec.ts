import { test, expect } from "@playwright/test";

test.describe("Admin events management flow", () => {
  test("admin dashboard loads with stats and quick actions", async ({
    page,
  }) => {
    await page.goto("/admin");

    // Wait for loading to complete
    await page.waitForSelector(".animate-spin", { state: "hidden", timeout: 10000 }).catch(() => {
      // Spinner may have already disappeared
    });

    await expect(
      page.getByRole("heading", { name: "Admin Dashboard" })
    ).toBeVisible();
    await expect(
      page.getByText("ARTONE 관리자 콘솔에 오신 것을 환영합니다.")
    ).toBeVisible();

    // Quick action buttons
    await expect(page.getByRole("link", { name: "+ 새 이벤트" })).toBeVisible();
    await expect(page.getByRole("link", { name: "+ 새 장소" })).toBeVisible();
  });

  test("admin layout has navigation links for events and venues", async ({
    page,
  }) => {
    await page.goto("/admin");

    const eventsNav = page.locator("header").getByRole("link", { name: "이벤트 관리" });
    const venuesNav = page.locator("header").getByRole("link", { name: "장소 관리" });

    await expect(eventsNav).toBeVisible();
    await expect(venuesNav).toBeVisible();
    await expect(eventsNav).toHaveAttribute("href", "/admin/events");
    await expect(venuesNav).toHaveAttribute("href", "/admin/venues");
  });

  test("admin events page has search, filters, and 'new event' button", async ({
    page,
  }) => {
    await page.goto("/admin/events");

    await expect(
      page.getByRole("heading", { name: "이벤트 관리" })
    ).toBeVisible();

    // New event button
    const newEventLink = page.getByRole("link", { name: "새 이벤트 추가" });
    await expect(newEventLink).toBeVisible();
    await expect(newEventLink).toHaveAttribute("href", "/admin/events/new");

    // Search input
    await expect(
      page.getByPlaceholder("제목, 설명 검색...")
    ).toBeVisible();

    // Type filter dropdown
    const typeSelect = page.locator('select').filter({ has: page.getByText("전시") }).first();
    await expect(typeSelect).toBeVisible();

    // Status filter dropdown
    const statusSelect = page.locator('select').filter({ has: page.getByText("초안") }).first();
    await expect(statusSelect).toBeVisible();
  });

  test("navigating to new event page shows the creation form", async ({
    page,
  }) => {
    await page.goto("/admin/events/new");

    await expect(
      page.getByRole("heading", { name: "새 이벤트 추가" })
    ).toBeVisible();

    // Form sections
    await expect(page.getByText("기본 정보")).toBeVisible();
    await expect(page.getByText("태그")).toBeVisible();
    await expect(page.getByText("이미지")).toBeVisible();
    await expect(page.getByText("가격 정보")).toBeVisible();
    await expect(page.getByText("기간")).toBeVisible();
    await expect(page.getByText("큐레이션")).toBeVisible();

    // Required fields
    await expect(page.getByLabel("제목 *")).toBeVisible();
    await expect(page.getByLabel("타입 *")).toBeVisible();
    await expect(page.getByLabel("시작일 *")).toBeVisible();
    await expect(page.getByLabel("종료일 *")).toBeVisible();

    // Submit and cancel buttons
    await expect(
      page.getByRole("button", { name: "이벤트 생성" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "취소" })
    ).toBeVisible();
  });

  test("new event form has correct default values", async ({ page }) => {
    await page.goto("/admin/events/new");

    // Event type defaults to '전시' (exhibition)
    const typeSelect = page.getByLabel("타입 *");
    await expect(typeSelect).toHaveValue("exhibition");

    // Status defaults to '초안' (draft)
    const statusSelect = page.getByLabel("상태 *");
    await expect(statusSelect).toHaveValue("draft");

    // Free event checkbox is unchecked by default
    const freeCheckbox = page.getByLabel("무료 이벤트");
    await expect(freeCheckbox).not.toBeChecked();

    // Featured checkbox is unchecked by default
    const featuredCheckbox = page.getByLabel("추천 이벤트로 표시");
    await expect(featuredCheckbox).not.toBeChecked();
  });

  test("clicking 'free event' checkbox hides price fields", async ({
    page,
  }) => {
    await page.goto("/admin/events/new");

    // Price fields visible by default
    await expect(page.getByLabel("최소 가격 (원)")).toBeVisible();
    await expect(page.getByLabel("최대 가격 (원)")).toBeVisible();

    // Check 'free event'
    await page.getByLabel("무료 이벤트").check();

    // Price fields should be hidden
    await expect(page.getByLabel("최소 가격 (원)")).not.toBeVisible();
    await expect(page.getByLabel("최대 가격 (원)")).not.toBeVisible();
  });
});
