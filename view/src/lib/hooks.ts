import { client } from "./rpc-client";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { FailedToFetchUserError } from "@/components/logged-provider";
import { toast } from "sonner";

/**
 * This hook will throw an error if the user is not logged in.
 * You can safely use it inside routes that are protected by the `LoggedProvider`.
 */
export const useUser = () => {
  return useSuspenseQuery({
    queryKey: ["user"],
    queryFn: () =>
      client.GET_USER({
        handleResponse: (res: Response) => {
          if (res.status === 401) {
            throw new FailedToFetchUserError(
              "Failed to fetch user",
              globalThis.location.href,
            );
          }

          return res.json();
        },
      }),
    retry: false,
  });
};

/**
 * This hook will return null if the user is not logged in.
 * You can safely use it inside routes that are not protected by the `LoggedProvider`.
 * Good for pages that are public, for example.
 */
export const useOptionalUser = () => {
  return useSuspenseQuery({
    queryKey: ["user"],
    queryFn: () =>
      client.GET_USER({
        handleResponse: async (res: Response) => {
          if (res.status === 401) {
            return null;
          }
          return res.json();
        },
      }),
    retry: false,
  });
};

/**
 * Hook for Deep Tagging tool
 */
export const useDeepTagging = () => {
  return useMutation({
    mutationFn: (imageUrl: string) => client.DEEP_TAGGING({ imageUrl }),
    onError: (error) => {
      toast.error("Falha ao analisar a imagem. Verifique se a URL é válida.");
    },
  });
};

/**
 * Hook for Instagram Post Generation tool
 */
export const useGenerateInstagramPost = () => {
  return useMutation({
    mutationFn: (input: {
      imageUrl: string;
      deepTaggingResult: any;
      optionalInfo?: string;
    }) => client.GENERATE_INSTAGRAM_POST(input),
    onError: (error) => {
      toast.error("Falha ao gerar post do Instagram. Tente novamente.");
    },
    onSuccess: () => {
      toast.success("Post do Instagram gerado com sucesso!");
    },
  });
};
