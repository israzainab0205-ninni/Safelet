import { supabase } from "@/integrations/supabase/client";

export interface ParentValidationResult {
  isValid: boolean;
  parentId?: string;
  parentName?: string;
  parentEmail?: string;
  error?: string;
}

/**
 * Parent email validation using database function (bypasses RLS)
 */
export async function validateParentEmailV3(parentEmail: string): Promise<ParentValidationResult> {
  try {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) {
      return {
        isValid: false,
        error: "Please enter a valid email address"
      };
    }

    // Use database function to validate parent email
    const { data, error } = await supabase
      .rpc('validate_parent_email', { parent_email: parentEmail });

    if (error) {
      console.error('Parent validation RPC error:', error);
      
      // Fallback to direct query if RPC fails
      const { data: fallbackData, error: fallbackError } = await supabase
        .from('users')
        .select('id, name, email, role, created_at')
        .eq('email', parentEmail)
        .eq('role', 'parent')
        .maybeSingle();

      if (fallbackError) {
        return {
          isValid: false,
          error: `Unable to verify parent account: ${fallbackError.message || 'Please try again later.'}`
        };
      }

      if (!fallbackData) {
        return {
          isValid: false,
          error: "No parent account found with this email address. Please ask your parent to register first."
        };
      }

      return {
        isValid: true,
        parentId: fallbackData.id,
        parentName: fallbackData.name,
        parentEmail: fallbackData.email
      };
    }

    if (!data || data.length === 0) {
      return {
        isValid: false,
        error: "No parent account found with this email address. Please ask your parent to register first."
      };
    }

    const parentData = data[0];

    // Verify it's actually a parent account
    if (parentData.role !== 'parent') {
      return {
        isValid: false,
        error: "This email belongs to a child account, not a parent account. Please use your parent's email address."
      };
    }

    return {
      isValid: true,
      parentId: parentData.id,
      parentName: parentData.name,
      parentEmail: parentData.email
    };

  } catch (error: any) {
    console.error('Error validating parent email:', error);
    return {
      isValid: false,
      error: "An unexpected error occurred while validating the parent email."
    };
  }
}

/**
 * Simple direct query approach (most reliable)
 */
export async function validateParentEmailDirect(parentEmail: string): Promise<ParentValidationResult> {
  try {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) {
      return {
        isValid: false,
        error: "Please enter a valid email address"
      };
    }

    // Direct query with minimal fields
    const { data, error } = await supabase
      .from('users')
      .select('id, name, email, role')
      .eq('email', parentEmail)
      .eq('role', 'parent')
      .limit(1);

    if (error) {
      console.error('Direct parent validation error:', error);
      return {
        isValid: false,
        error: `Database error: ${error.message || 'Please try again later.'}`
      };
    }

    if (!data || data.length === 0) {
      return {
        isValid: false,
        error: "No parent account found with this email address. Please ask your parent to register first."
      };
    }

    const parentData = data[0];

    return {
      isValid: true,
      parentId: parentData.id,
      parentName: parentData.name,
      parentEmail: parentData.email
    };

  } catch (error: any) {
    console.error('Error validating parent email directly:', error);
    return {
      isValid: false,
      error: "An unexpected error occurred while validating the parent email."
    };
  }
}

