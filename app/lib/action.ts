import {z} from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { AuthError } from 'next-auth';
import { signIn } from '../../auth';



const LoginSchema = z.object({
  address: z.string().startsWith('0x'),
  signature: z.string().min(1),
  nonce: z.string(),
});


 export type State = {
  errors?: {
    address?: string[];
    signature?: string[];
    prompt?: string[];
  };
  message?: string | null;
};

//Server Action for wallet-based Login



export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

