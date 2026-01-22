import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUserStore } from "@/stores/user-store";
import type { User } from "@/types";

// Mock API functions - replace with real API calls
const fetchCurrentUser = async (): Promise<User | null> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // Check if there's a stored user (simulating session check)
  const storedUser = localStorage.getItem("mrshady-user-storage");
  if (storedUser) {
    try {
      const parsed = JSON.parse(storedUser);
      return parsed.state?.user || null;
    } catch {
      return null;
    }
  }
  return null;
};

const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // Mock validation
  if (!email || !password) {
    throw new Error("Email and password are required");
  }
  
  // Mock user response
  return {
    id: "1",
    email,
    name: "John Doe",
    avatar: `https://ui-avatars.com/api/?name=John+Doe&background=8b5cf6&color=fff`,
    role: "student",
    createdAt: new Date().toISOString(),
  };
};

const registerUser = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}): Promise<User> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // Mock validation
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }
  
  return {
    id: "1",
    email,
    name,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8b5cf6&color=fff`,
    role: "student",
    createdAt: new Date().toISOString(),
  };
};

// Query Keys
export const authKeys = {
  user: ["auth", "user"] as const,
};

// Hooks
export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.user,
    queryFn: fetchCurrentUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const { setUser } = useUserStore();
  
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData(authKeys.user, user);
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const { setUser } = useUserStore();
  
  return useMutation({
    mutationFn: registerUser,
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData(authKeys.user, user);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const { logout } = useUserStore();
  
  return useMutation({
    mutationFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return { success: true };
    },
    onSuccess: () => {
      logout();
      queryClient.setQueryData(authKeys.user, null);
      queryClient.clear();
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const { updateProfile } = useUserStore();
  
  return useMutation({
    mutationFn: async (data: Partial<User>) => {
      await updateProfile(data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.user });
    },
  });
}
