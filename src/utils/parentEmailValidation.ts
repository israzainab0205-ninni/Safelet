import { supabase } from "@/integrations/supabase/client";

export interface ParentValidationResult {
  isValid: boolean;
  parentId?: string;
  parentName?: string;
  parentEmail?: string;
  error?: string;
}

/**
 * Validates if a parent email exists and is a valid parent account
 */
export async function validateParentEmail(parentEmail: string): Promise<ParentValidationResult> {
  try {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) {
      return {
        isValid: false,
        error: "Please enter a valid email address"
      };
    }

    // Check if parent exists in database
    const { data: parentData, error: parentError } = await supabase
      .from('users')
      .select('id, name, email, role, created_at')
      .eq('email', parentEmail)
      .eq('role', 'parent')
      .maybeSingle();

    if (parentError) {
      console.error('Parent validation error:', parentError);
      
      if (parentError.code === 'PGRST116') {
        // No rows returned
        return {
          isValid: false,
          error: "No parent account found with this email address. Please ask your parent to register first."
        };
      }
      
      if (parentError.status === 406) {
        return {
          isValid: false,
          error: "Access denied. Please check your database permissions or try again later."
        };
      }
      
      return {
        isValid: false,
        error: `Unable to verify parent account: ${parentError.message || 'Please try again later.'}`
      };
    }

    if (!parentData) {
      return {
        isValid: false,
        error: "No parent account found with this email address."
      };
    }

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
 * Checks if an email is already registered (for any role)
 */
export async function checkEmailExists(email: string): Promise<{
  exists: boolean;
  role?: string;
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('role')
      .eq('email', email)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return { exists: false };
      }
      return { exists: false, error: error.message };
    }

    return {
      exists: true,
      role: data?.role
    };

  } catch (error: any) {
    console.error('Error checking email existence:', error);
    return {
      exists: false,
      error: "Unable to check email availability."
    };
  }
}

/**
 * Gets parent information by email
 */
export async function getParentByEmail(parentEmail: string): Promise<{
  success: boolean;
  parent?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  error?: string;
}> {
  try {
    const validation = await validateParentEmail(parentEmail);
    
    if (!validation.isValid) {
      return {
        success: false,
        error: validation.error
      };
    }

    return {
      success: true,
      parent: {
        id: validation.parentId!,
        name: validation.parentName!,
        email: validation.parentEmail!,
        role: 'parent'
      }
    };

  } catch (error: any) {
    console.error('Error getting parent by email:', error);
    return {
      success: false,
      error: "Unable to retrieve parent information."
    };
  }
}
