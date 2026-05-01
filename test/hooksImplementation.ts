import { useEffect, useState } from "react";

export default function useCounter(intial: number = 0) {
  const [counter, setCounter] = useState(intial);

  const increment = () => setCounter(counter + 1);
  const decrement = () => setCounter(counter - 1);
  const reset = () => setCounter(0);

  return { counter, increment, decrement, reset };
}

// useEfffect test

export function useDoccumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

// use async hoook

export function useUser() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/test/user")
      .then((res) => res.json)
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  });

  return { user, loading };
}

// localstorgae hook
export function useLocalStorage(key: string, initialValue: string) {
  const [value, setValue] = useState(
    () => localStorage.getItem(key) ?? initialValue,
  );

  function updateStoredValue(key: string, value: string) {
    localStorage.setItem(key, value);
    setValue(value);
  }
  return [value, updateStoredValue] as const;
}

// auth redirection hook

// export function useAuthRedirection(user: any) {
// 	const router = useRouter()
// 	useEffect(() => {
// 		if (!user) {
// 			router.push("/login")
// 		}
// 	}, [user, router])
// }

// use debounce hook

export function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
