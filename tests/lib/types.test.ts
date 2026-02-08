import { describe, it, expect } from "vitest";
import type {
  EventType,
  EventStatus,
  UserRole,
  Event,
  Venue,
  EventFormData,
  EventFilters,
} from "@/lib/types";

describe("lib/types", () => {
  describe("EventType", () => {
    it("accepts all valid event types", () => {
      const validTypes: EventType[] = [
        "exhibition",
        "classic_concert",
        "opera",
        "musical",
        "theater",
        "other",
      ];
      expect(validTypes).toHaveLength(6);
      validTypes.forEach((type) => {
        expect(typeof type).toBe("string");
      });
    });
  });

  describe("EventStatus", () => {
    it("accepts all valid event statuses", () => {
      const validStatuses: EventStatus[] = ["draft", "published", "archived"];
      expect(validStatuses).toHaveLength(3);
    });
  });

  describe("UserRole", () => {
    it("accepts all valid user roles", () => {
      const validRoles: UserRole[] = ["user", "admin"];
      expect(validRoles).toHaveLength(2);
    });
  });

  describe("Event interface", () => {
    it("can construct a minimal event object", () => {
      const event: Event = {
        id: "evt-1",
        venue_id: null,
        title: "Test Exhibition",
        subtitle: null,
        description: null,
        event_type: "exhibition",
        category: null,
        mood_tags: [],
        tags: [],
        image_url: null,
        thumbnail_url: null,
        gallery_urls: [],
        price_min: null,
        price_max: null,
        is_free: true,
        booking_url: null,
        featured_flag: false,
        curated_score: 0,
        status: "draft",
        start_date: "2026-03-01",
        end_date: "2026-03-31",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      };

      expect(event.id).toBe("evt-1");
      expect(event.title).toBe("Test Exhibition");
      expect(event.is_free).toBe(true);
      expect(event.mood_tags).toEqual([]);
      expect(event.venue).toBeUndefined();
    });

    it("can include an optional venue relation", () => {
      const venue: Venue = {
        id: "v-1",
        name: "Seoul Arts Center",
        address: "Seoul",
        district: "Seocho",
        latitude: 37.48,
        longitude: 127.01,
        description: null,
        image_url: null,
        website: null,
        phone: null,
        capacity: 2000,
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      };

      const event: Event = {
        id: "evt-2",
        venue_id: venue.id,
        title: "Concert",
        subtitle: null,
        description: null,
        event_type: "classic_concert",
        category: null,
        mood_tags: [],
        tags: ["classical"],
        image_url: null,
        thumbnail_url: null,
        gallery_urls: [],
        price_min: 30000,
        price_max: 150000,
        is_free: false,
        booking_url: null,
        featured_flag: true,
        curated_score: 85,
        status: "published",
        start_date: "2026-04-01",
        end_date: "2026-04-01",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
        venue,
      };

      expect(event.venue).toBeDefined();
      expect(event.venue!.name).toBe("Seoul Arts Center");
      expect(event.venue_id).toBe("v-1");
    });
  });

  describe("EventFilters interface", () => {
    it("allows partial filter construction", () => {
      const empty: EventFilters = {};
      expect(empty.search).toBeUndefined();

      const partial: EventFilters = {
        event_type: "opera",
        featured_only: true,
      };
      expect(partial.event_type).toBe("opera");
      expect(partial.featured_only).toBe(true);
      expect(partial.status).toBeUndefined();
    });
  });
});
