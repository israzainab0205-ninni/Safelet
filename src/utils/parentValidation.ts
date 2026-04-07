import { supabase } from "@/integrations/supabase/client";

/**
 * Ensures the current user has a parent profile in the database
 * If the profile doesn't exist, it creates one
 */
export async function ensureParentProfile() {
  try {
    // Get current user
    const { data: { user: currentUser }, error: currentUserError } = await supabase.auth.getUser();
    
    if (currentUserError || !currentUser) {
      throw new Error('You must be logged in to perform this action.');
    }

    // Check if parent profile exists
    const { data: parentProfile, error: parentError } = await supabase
      .from('users')
      .select('id, name, email, role')
      .eq('id', currentUser.id)
      .eq('role', 'parent')
      .single();

    if (parentError || !parentProfile) {
      // Create parent profile if it doesn't exist
      const { error: createParentError } = await supabase
        .from('users')
        .insert({
          id: currentUser.id,
          name: currentUser.user_metadata?.name || 'Parent',
          email: currentUser.email || '',
          role: 'parent'
        });

      if (createParentError) {
        console.error('Error creating parent profile:', createParentError);
        throw new Error('Failed to create parent profile. Please try again.');
      }

      return {
        id: currentUser.id,
        name: currentUser.user_metadata?.name || 'Parent',
        email: currentUser.email || '',
        role: 'parent'
      };
    }

    return parentProfile;
  } catch (error) {
    console.error('Error ensuring parent profile:', error);
    throw error;
  }
}

/**
 * Validates that the current user is a parent
 */
export async function validateParentAccount() {
  try {
    const parentProfile = await ensureParentProfile();
    
    if (parentProfile.role !== 'parent') {
      throw new Error('Only parent accounts can add children.');
    }

    return parentProfile;
  } catch (error) {
    console.error('Error validating parent account:', error);
    throw error;
  }
}

