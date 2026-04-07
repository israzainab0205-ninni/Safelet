# Parent Email Validation Schema

## Overview
This document describes the schema and validation logic for parent email verification during child account signup.

## Database Schema

### Users Table
```sql
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'parent' CHECK (role IN ('parent', 'child')),
  parent_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Key Fields for Parent Validation
- `email`: Unique email address of the user
- `role`: Must be 'parent' for parent accounts
- `parent_id`: References parent's ID for child accounts

## Validation Logic

### 1. Child Signup Process
When a child signs up, the system:

1. **Validates Parent Email Format**
   - Checks if email is valid format
   - Ensures field is not empty

2. **Checks Parent Existence**
   ```sql
   SELECT id, role 
   FROM users 
   WHERE email = ? AND role = 'parent'
   ```

3. **Validates Parent Role**
   - Ensures the email belongs to a parent account
   - Not a child account

4. **Creates Child Account**
   - Links child to parent via `parent_id`
   - Sets child role to 'child'

### 2. Error Handling

#### Invalid Parent Email
- **Error**: "Invalid Parent Email"
- **Message**: "The parent email you entered is not registered or not a parent account."
- **Action**: Prevent child account creation

#### Parent Not Found
- **Error**: "Parent Not Found"
- **Message**: "No parent account found with this email address."
- **Action**: Show registration link for parent

#### Invalid Role
- **Error**: "Invalid Account Type"
- **Message**: "This email belongs to a child account, not a parent account."
- **Action**: Request parent email

## Frontend Schema

### Signup Form Data
```typescript
interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'parent' | 'child';
  parentEmail: string; // Required for child accounts
}
```

### Validation Rules
```typescript
const validationRules = {
  parentEmail: {
    required: signupData.role === 'child',
    type: 'email',
    message: 'Parent email is required for child accounts'
  }
};
```

## API Endpoints

### Parent Validation Query
```sql
-- Check if parent exists and is valid
SELECT 
  id,
  name,
  email,
  role,
  created_at
FROM users 
WHERE email = $1 
  AND role = 'parent'
LIMIT 1;
```

### Child Account Creation
```sql
-- Create child account with parent reference
INSERT INTO users (
  id,
  name,
  email,
  role,
  parent_id,
  created_at,
  updated_at
) VALUES (
  $1, -- child user ID
  $2, -- child name
  $3, -- child email
  'child',
  $4, -- parent ID
  NOW(),
  NOW()
);
```

## Security Considerations

### Row Level Security (RLS)
```sql
-- Allow parents to read their children
CREATE POLICY "Parents can read their children" ON users
FOR SELECT USING (
  auth.uid() = id OR 
  (SELECT role FROM users WHERE id = auth.uid()) = 'parent' 
  AND parent_id = auth.uid()
);

-- Allow children to read their own profile
CREATE POLICY "Children can read own profile" ON users
FOR SELECT USING (auth.uid() = id);
```

### Data Validation
- Email format validation on frontend
- Database constraints for role validation
- Foreign key constraints for parent-child relationships

## Usage Examples

### Valid Parent Email Check
```typescript
// Check if parent email is valid
const { data: parentData, error: parentError } = await supabase
  .from('users')
  .select('id, role')
  .eq('email', parentEmail)
  .eq('role', 'parent')
  .single();

if (parentError || !parentData) {
  throw new Error('Invalid parent email');
}
```

### Child Account Creation
```typescript
// Create child with parent reference
const { error: userError } = await supabase
  .from('users')
  .insert({
    id: childUserId,
    name: childName,
    email: childEmail,
    role: 'child',
    parent_id: parentData.id
  });
```

## Error Messages

| Error Type | Message | Action |
|------------|---------|--------|
| Invalid Email | "Please enter a valid email address" | Fix email format |
| Parent Not Found | "No parent account found with this email" | Register parent first |
| Wrong Role | "This email belongs to a child account" | Use parent email |
| Database Error | "Unable to verify parent account" | Try again later |

## Testing

### Test Cases
1. **Valid Parent Email** - Should allow child signup
2. **Invalid Email Format** - Should show format error
3. **Non-existent Email** - Should show not found error
4. **Child Email Used** - Should show wrong role error
5. **Empty Parent Email** - Should show required error

### Test Data
```sql
-- Insert test parent
INSERT INTO users (id, name, email, role) 
VALUES ('parent-uuid', 'Test Parent', 'parent@test.com', 'parent');

-- Test child signup with parent email
-- Should succeed
```

This schema ensures proper parent-child relationships and prevents unauthorized account creation.

