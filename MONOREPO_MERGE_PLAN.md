# Monorepo Merge Plan: Web + Mobile Coexistence

## 🎯 Goal
Create a unified monorepo structure where fenago21 (Next.js web) and political-tracker-app (React Native mobile) coexist and share common code.

## 📁 New Folder Structure

```
efficacy-monorepo/
├── apps/
│   ├── web/                    # fenago21 (Next.js)
│   │   ├── app/
│   │   ├── components/
│   │   ├── libs/
│   │   ├── models/
│   │   ├── public/
│   │   ├── package.json
│   │   ├── next.config.js
│   │   └── tsconfig.json
│   │
│   └── mobile/                 # political-tracker-app (Expo)
│       ├── app/
│       ├── components/
│       ├── services/
│       ├── stores/
│       ├── package.json
│       ├── app.json
│       └── tsconfig.json
│
├── packages/
│   ├── shared-types/           # Shared TypeScript types
│   │   ├── src/
│   │   │   ├── politician.ts
│   │   │   ├── bill.ts
│   │   │   ├── event.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── shared-constants/       # Shared constants
│   │   ├── src/
│   │   │   ├── colors.ts
│   │   │   ├── api-urls.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── shared-utils/           # Shared utility functions
│   │   ├── src/
│   │   │   ├── date-utils.ts
│   │   │   ├── string-utils.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── api-client/             # Shared API client
│       ├── src/
│       │   ├── politicians.ts
│       │   ├── bills.ts
│       │   ├── events.ts
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
│
├── .env                        # Root environment variables
├── .gitignore                  # Root gitignore
├── package.json                # Root package.json (workspace config)
├── pnpm-workspace.yaml         # Workspace configuration
├── turbo.json                  # Turborepo config (optional)
└── README.md                   # Monorepo documentation
```

## 🔧 Implementation Steps

### Phase 1: Create Monorepo Structure (30 min)

1. **Create new root folder**
   ```bash
   mkdir efficacy-monorepo
   cd efficacy-monorepo
   ```

2. **Create folder structure**
   ```bash
   mkdir -p apps/web apps/mobile packages/shared-types packages/shared-constants packages/shared-utils packages/api-client
   ```

3. **Move existing projects**
   ```bash
   # Move fenago21 to apps/web
   mv ../fenago21/* apps/web/
   
   # Move political-tracker-app to apps/mobile
   mv ../political-tracker-app/* apps/mobile/
   ```

### Phase 2: Set Up Workspace Configuration (15 min)

4. **Create root package.json**
   ```json
   {
     "name": "efficacy-monorepo",
     "version": "1.0.0",
     "private": true,
     "workspaces": [
       "apps/*",
       "packages/*"
     ],
     "scripts": {
       "dev:web": "pnpm --filter web dev",
       "dev:mobile": "pnpm --filter mobile start",
       "build:web": "pnpm --filter web build",
       "build:mobile": "pnpm --filter mobile build",
       "dev": "pnpm --parallel --filter \"./apps/*\" dev",
       "lint": "pnpm --recursive lint",
       "clean": "pnpm --recursive clean"
     },
     "devDependencies": {
       "turbo": "^1.10.0",
       "typescript": "^5.4.3"
     }
   }
   ```

5. **Create pnpm-workspace.yaml**
   ```yaml
   packages:
     - 'apps/*'
     - 'packages/*'
   ```

### Phase 3: Create Shared Packages (45 min)

6. **Create shared-types package**
   - Extract common types from both projects
   - Politicians, Bills, Events, User types
   - Make them platform-agnostic

7. **Create shared-constants package**
   - Colors, API URLs, configuration
   - Brand identity values
   - Design tokens

8. **Create shared-utils package**
   - Date formatting functions
   - String utilities
   - Validation functions

9. **Create api-client package**
   - Shared API client logic
   - Can be used by both web and mobile
   - Abstract away fetch/axios differences

### Phase 4: Update Project Configurations (30 min)

10. **Update apps/web/package.json**
    ```json
    {
      "name": "web",
      "dependencies": {
        "@efficacy/shared-types": "workspace:*",
        "@efficacy/shared-constants": "workspace:*",
        "@efficacy/shared-utils": "workspace:*",
        "@efficacy/api-client": "workspace:*"
      }
    }
    ```

11. **Update apps/mobile/package.json**
    ```json
    {
      "name": "mobile",
      "dependencies": {
        "@efficacy/shared-types": "workspace:*",
        "@efficacy/shared-constants": "workspace:*",
        "@efficacy/shared-utils": "workspace:*",
        "@efficacy/api-client": "workspace:*"
      }
    }
    ```

12. **Update tsconfig.json files**
    - Add path aliases for shared packages
    - Ensure proper module resolution

### Phase 5: Migrate Code to Shared Packages (60 min)

13. **Move shared types**
    - Extract `Politician`, `Bill`, `Event` types
    - Move to `packages/shared-types/src/`
    - Update imports in both apps

14. **Move shared constants**
    - Extract colors, API URLs
    - Move to `packages/shared-constants/src/`
    - Update imports in both apps

15. **Move shared utilities**
    - Extract date formatting, string utils
    - Move to `packages/shared-utils/src/`
    - Update imports in both apps

### Phase 6: Environment Variables (15 min)

16. **Create root .env file**
    ```env
    # Shared API Keys
    GOOGLE_CIVIC_API_KEY=your_key_here
    GOOGLE_MAPS_API_KEY=your_key_here
    OPENSTATES_API_KEY=your_key_here
    
    # Web-specific
    NEXTAUTH_SECRET=your_secret
    MONGODB_URI=your_mongodb_uri
    STRIPE_SECRET_KEY=your_stripe_key
    
    # Mobile-specific
    EXPO_PUBLIC_API_URL=http://localhost:3000
    ```

17. **Create apps/web/.env.local** (web-specific vars)
18. **Create apps/mobile/.env** (mobile-specific vars)

### Phase 7: Testing & Verification (30 min)

19. **Install all dependencies**
    ```bash
    pnpm install
    ```

20. **Test web app**
    ```bash
    pnpm dev:web
    # Should run on http://localhost:3000
    ```

21. **Test mobile app**
    ```bash
    pnpm dev:mobile
    # Should start Expo dev server
    ```

22. **Verify shared packages work**
    - Import shared types in both apps
    - Ensure no build errors
    - Test hot reload works

## 📦 Shared Packages Details

### @efficacy/shared-types
**Purpose**: Platform-agnostic TypeScript types

**Contents**:
```typescript
// politician.ts
export interface Politician {
  id: string;
  name: string;
  position: string;
  party: 'Democrat' | 'Republican' | 'Independent' | 'Other';
  level: 'Federal' | 'State' | 'Local';
  // ... rest of fields
}

// bill.ts
export interface Bill {
  id: string;
  title: string;
  status: string;
  // ... rest of fields
}

// event.ts
export interface Event {
  id: string;
  title: string;
  date: string;
  // ... rest of fields
}
```

### @efficacy/shared-constants
**Purpose**: Shared configuration values

**Contents**:
```typescript
// colors.ts
export const Colors = {
  light: {
    primary: '#3B82F6',
    secondary: '#6366F1',
    // ... rest of colors
  },
  dark: {
    primary: '#60A5FA',
    // ... rest of colors
  }
};

// api-urls.ts
export const API_URLS = {
  googleCivic: 'https://www.googleapis.com/civicinfo/v2',
  openStates: 'https://v3.openstates.org',
};
```

### @efficacy/shared-utils
**Purpose**: Reusable utility functions

**Contents**:
```typescript
// date-utils.ts
export function formatDate(date: Date | string): string {
  // Platform-agnostic date formatting
}

// string-utils.ts
export function truncate(str: string, length: number): string {
  // String truncation logic
}
```

### @efficacy/api-client
**Purpose**: Shared API client logic

**Contents**:
```typescript
// politicians.ts
export async function fetchPoliticians(address: string) {
  // Shared API logic that works on both web and mobile
}

// bills.ts
export async function fetchBills(filters: BillFilters) {
  // Shared API logic
}
```

## 🎯 Benefits of This Structure

### Code Reuse
- ✅ Share types between web and mobile
- ✅ Share API client logic
- ✅ Share utility functions
- ✅ Share constants and configuration

### Independent Development
- ✅ Web and mobile teams can work independently
- ✅ Each app has its own dependencies
- ✅ Each app can be deployed separately

### Consistency
- ✅ Same data types across platforms
- ✅ Same API client behavior
- ✅ Same business logic

### Maintainability
- ✅ Fix bugs in one place
- ✅ Update types in one place
- ✅ Easier to onboard new developers

## 🚀 Running the Monorepo

### Development
```bash
# Run both apps simultaneously
pnpm dev

# Run only web
pnpm dev:web

# Run only mobile
pnpm dev:mobile
```

### Building
```bash
# Build web app
pnpm build:web

# Build mobile app
pnpm build:mobile
```

### Adding Dependencies
```bash
# Add to web app
pnpm --filter web add package-name

# Add to mobile app
pnpm --filter mobile add package-name

# Add to shared package
pnpm --filter @efficacy/shared-types add package-name
```

## 📝 Migration Checklist

- [ ] Create monorepo folder structure
- [ ] Move fenago21 to apps/web
- [ ] Move political-tracker-app to apps/mobile
- [ ] Create root package.json with workspaces
- [ ] Create pnpm-workspace.yaml
- [ ] Create shared-types package
- [ ] Create shared-constants package
- [ ] Create shared-utils package
- [ ] Create api-client package
- [ ] Extract common types to shared-types
- [ ] Extract constants to shared-constants
- [ ] Extract utilities to shared-utils
- [ ] Update imports in web app
- [ ] Update imports in mobile app
- [ ] Set up root .env file
- [ ] Test web app runs
- [ ] Test mobile app runs
- [ ] Verify hot reload works
- [ ] Update documentation

## ⚠️ Important Notes

1. **Don't break existing functionality**: Each app should continue to work as before
2. **Gradual migration**: Move code to shared packages incrementally
3. **Test frequently**: Run both apps after each major change
4. **Keep .env files separate**: Each app may need different environment variables
5. **Use workspace protocol**: Use `workspace:*` in package.json dependencies

## 🔗 Next Steps After Merge

1. **Set up CI/CD**: Configure GitHub Actions to build both apps
2. **Add Turborepo**: Optimize build caching and parallel execution
3. **Create shared components**: Extract reusable UI components
4. **Set up Storybook**: Document shared components
5. **Add E2E tests**: Test both apps together

## 📚 Resources

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Monorepo Best Practices](https://monorepo.tools/)

---

**Estimated Time**: 3-4 hours
**Difficulty**: Medium
**Risk**: Low (both apps remain functional)
