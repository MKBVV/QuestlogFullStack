import { mount } from "@vue/test-utils";
import Button from "@/components/button/Button.vue";
import { describe, it, expect } from "vitest";

describe("Button", () => {
  it("renders slot content", () => {
    const wrapper = mount(Button, { slots: { default: "Click Me" } });
    expect(wrapper.text()).toContain("Click Me");
  });

  it("renders as a button element by default", () => {
    const wrapper = mount(Button, { slots: { default: "OK" } });
    expect(wrapper.element.tagName).toBe("BUTTON");
  });
});
