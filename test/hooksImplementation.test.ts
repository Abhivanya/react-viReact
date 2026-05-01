import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import useCounter, {
  useDebounce,
  useDoccumentTitle,
  useLocalStorage,
  useUser,
} from "./hooksImplementation";
// import { useRouter } from "next/navigation"

describe("useCounter", () => {
  it("start with initial default value", () => {
    const { result } = renderHook(() => useCounter(5));

    expect(result.current.counter).toBe(5);
  });

  it("count should increment", () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
    });
    expect(result.current.counter).toBe(1);
  });

  it("count should decrement", () => {
    const { result } = renderHook(() => useCounter(54));

    act(() => {
      result.current.decrement();
    });
    expect(result.current.counter).toBe(53);
  });

  it("count should reset count ", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.reset();
    });
    expect(result.current.counter).toBe(0);
  });
});

describe("Testing effects hooks", () => {
  it("Doccumetn title", () => {
    renderHook(() => useDoccumentTitle("Test Title"));
    expect(document.title).toBe("Test Title");
  });

  it("should title update when change", () => {
    const { rerender } = renderHook(({ title }) => useDoccumentTitle(title), {
      initialProps: { title: "test" },
    });

    rerender({ title: "new Title" });
    expect(document.title).toBe("new Title");
  });
});

describe("async hook ", () => {
  it("should fetch user", async () => {
    vi.spyOn(globalThis as any, "fetch").mockResolvedValue({
      json: async () => ({ name: "vanya" }),
    } as any);

    const { result } = renderHook(() => useUser());

    // inital state
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    console.log(result.current.user);
    expect(result.current.user).resolves.toHaveProperty("name");
  });
});

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });
  it("should return intial value", () => {
    const { result } = renderHook(() => useLocalStorage("test1", "firstvalue"));

    expect(result.current[0]).toBe("firstvalue");
  });

  it("should storue value", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test2", "intialValue"),
    );

    expect(result.current[0]).toBe("intialValue");
    act(() => {
      result.current[1]("test2", "newValue");
    });
    expect(result.current[0]).toBe("newValue");
  });
});

// next navigantion hook test
// describe.skip("useRedirection", () => {
// 	it("redirect to login page", () => {
// 		const router = useRouter()
// 		renderHook(() => useAuthRedirection(null))

// 		expect(router.push).toHaveBeenCalledWith("/login")
// 	})
// })

// deboucne hook test

describe.skip("debounce hook test", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(
    ({ value }) => useDebounce(value, 500),
    {
      initialProps: { value: "a" },
    },
  );
  rerender({ value: "abc" });
  // stil have old value not imedate udpate
  expect(result.current).toBe("a");

  vi.advanceTimersByTime(500);
  expect(result.current).toBe("abc");

  vi.useRealTimers();
});
