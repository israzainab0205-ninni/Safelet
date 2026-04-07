import { supabase } from "@/integrations/supabase/client";

export interface ParentValidationResult {
  isValid: boolean;
  parentId?: string;
  parentName?: string;
  parentEmail?: string;
  error?: string;
}

/**
 * Alternative parent email validation that handles RLS issues
 */
export async function validateParentEmailV2(parentEmail: string): Promise<ParentValidationResult> {
  try {
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(parentEmail)) {
      return {
        isValid: false,
        error: "Please enter a valid email address"
      };
    }

    // Try multiple approaches to find parent
    let parentData = null;
    let lastError = null;

    // Approach 1: Try with RLS bypass (if possible)
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, name, email, role, created_at')
        .eq('email', parentEmail)
        .eq('role', 'parent')
        .maybeSingle();

      if (!error && data) {
        parentData = data;
      } else {
        lastError = error;
      }
    } catch (err) {
      lastError = err;
    }

    // Approach 2: Try without role filter (in case RLS is blocking)
    if (!parentData) {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('id, name, email, role, created_at')
          .eq('email', parentEmail)
          .maybeSingle();

        if (!error && data) {
          // Check if it's a parent account
          if (data.role === 'parent') {
            parentData = data;
          } else {
            return {
              isValid: false,
              error: "This email belongs to a child account, not a parent account. Please use your parent's email address."
            };
          }
        } else {
          lastError = error;
        }
      } catch (err) {
        lastError = err;
      }
    }

    // Approach 3: Try with auth context (if user is logged in)
    if (!parentData) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data, error } = await supabase
            .from('users')
            .select('id, name, email, role, created_at')
            .eq('email', parentEmail)
            .eq('role', 'parent')
            .maybeSingle();

          if (!error && data) {
            parentData = data;
          } else {
            lastError = error;
          }
        }
      } catch (err) {
        lastError = err;
      }
    }

    // If still no data, return error
    if (!parentData) {
      if (lastError) {
        console.error('All parent validation approaches failed:', lastError);
        
        if (lastError.status === 406) {
          return {
            isValid: false,
            error: "Database access denied. Please contact support or try again later."
          };
        }
        
        return {
          isValid: false,
          error: "Unable to verify parent account. Please ensure the parent email is correct and try again."
        };
      }

      return {
        isValid: false,
        error: "No parent account found with this email address. Please ask your parent to register first."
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
 * Simple email existence check without role validation
 */
export async function checkEmailExistsSimple(email: string): Promise<{
  exists: boolean;
  role?: string;
  error?: string;
}> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('role')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.error('Email existence check error:', error);
      return { exists: false, error: error.message };
    }

    return {
      exists: !!data,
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

