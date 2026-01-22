# MyCampus - Product Requirements Document (PRD)

## Document Information
| Field | Value |
|-------|-------|
| **Product Name** | MyCampus |
| **Version** | 1.0 |
| **Last Updated** | January 2026 |
| **Status** | In Development |

---

## 1. Executive Summary

### 1.1 Product Vision
MyCampus is a unified smart campus management application designed to streamline daily campus operations for students, staff, and administrators. It integrates three core modules—Hostel Maintenance, Smart Canteen, and Bus Tracking—into a single, intuitive platform.

### 1.2 Problem Statement
Campus communities face fragmented systems for:
- Reporting and tracking hostel maintenance issues
- Ordering food from canteens with long wait times
- Tracking college bus locations and schedules

### 1.3 Solution
A unified mobile-first web application that provides:
- Real-time maintenance request tracking
- Digital canteen ordering with pickup scheduling
- Live GPS bus tracking with ETA calculations

---

## 2. Target Users & Personas

### 2.1 User Roles

| Role | Description | Access Level |
|------|-------------|--------------|
| **Student** | Primary end-user living in hostels | View & create requests, place orders, track buses |
| **Maintenance Staff** | Handles hostel repair requests | View assigned complaints, update status |
| **Canteen Staff** | Manages food orders | View orders, update menu, manage availability |
| **Transport Staff** | Bus drivers and coordinators | Update bus location, manage routes |
| **Admin** | System administrators | Full access to all modules and settings |

### 2.2 User Personas

#### Student - Priya (20, B.Tech Student)
- Lives in Hostel Block A, Room 205
- Needs quick maintenance for room issues
- Orders food during study breaks
- Relies on college bus for daily commute

#### Maintenance Staff - Ramesh (35, Electrician)
- Handles electrical complaints across hostels
- Needs clear task assignments and priorities
- Updates completion status from mobile

#### Canteen Staff - Sunita (28, Kitchen Manager)
- Manages daily menu and availability
- Processes 200+ orders during peak hours
- Needs real-time order notifications

#### Admin - Dr. Kumar (45, Hostel Warden)
- Oversees all hostel maintenance
- Monitors response times and resolution rates
- Assigns tasks to staff members

---

## 3. Feature Specifications

### 3.1 Module 1: Hostel Maintenance

#### 3.1.1 Student Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Submit Complaint | Create new maintenance request with title, description, category | P0 |
| Upload Images | Attach photos to illustrate the issue (max 5 images) | P0 |
| View My Complaints | List of all submitted complaints with status | P0 |
| Track Status | Real-time status updates (Pending → Assigned → In Progress → Resolved) | P0 |
| Filter & Search | Filter by status, category, date | P1 |
| Notifications | Push notifications on status changes | P1 |

#### 3.1.2 Maintenance Staff Features
| Feature | Description | Priority |
|---------|-------------|----------|
| View Assigned Tasks | List of complaints assigned to them | P0 |
| Update Status | Change complaint status with notes | P0 |
| Add Resolution Notes | Document the fix applied | P0 |
| View History | Past resolved complaints | P1 |

#### 3.1.3 Admin Features
| Feature | Description | Priority |
|---------|-------------|----------|
| View All Complaints | Dashboard of all complaints across campus | P0 |
| Assign Staff | Assign complaints to maintenance workers | P0 |
| Set Priority | Mark complaints as urgent/normal | P0 |
| Analytics | Response time, resolution rate, category breakdown | P1 |
| Export Reports | Download CSV/PDF reports | P2 |

#### 3.1.4 Complaint Categories
- Water (leakage, supply issues)
- Electrical (fan, lights, switches)
- Cleaning (room, bathroom, common areas)
- Food (mess-related issues)
- Furniture (bed, table, chair, cupboard)
- Other

#### 3.1.5 Complaint Status Flow
```
┌─────────┐    ┌──────────┐    ┌─────────────┐    ┌──────────┐    ┌────────┐
│ Pending │ →  │ Assigned │ →  │ In Progress │ →  │ Resolved │ →  │ Closed │
└─────────┘    └──────────┘    └─────────────┘    └──────────┘    └────────┘
     │                                                                  ↑
     └──────────────────────────────────────────────────────────────────┘
                            (Auto-close after 7 days)
```

---

### 3.2 Module 2: Smart Canteen

#### 3.2.1 Student Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Browse Menu | View all available food items with images | P0 |
| Filter by Category | Breakfast, Lunch, Snacks, Beverages, etc. | P0 |
| Check Availability | Real-time item availability status | P0 |
| Add to Cart | Build order with quantities | P0 |
| Select Pickup Time | Choose 30-minute pickup slots | P0 |
| Place Order | Submit order with payment pending | P0 |
| View Order Status | Track order: Pending → Confirmed → Preparing → Ready | P0 |
| Order History | Past orders with reorder option | P1 |
| Notifications | Alert when order is ready for pickup | P1 |

#### 3.2.2 Canteen Staff Features
| Feature | Description | Priority |
|---------|-------------|----------|
| View Orders | Real-time order queue | P0 |
| Update Order Status | Mark as preparing/ready/collected | P0 |
| Manage Availability | Toggle item availability | P0 |
| Update Prep Time | Adjust estimated preparation time | P1 |

#### 3.2.3 Admin Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Manage Menu | Add/edit/delete menu items | P0 |
| Set Pricing | Update item prices | P0 |
| View Analytics | Peak hours, popular items, revenue | P1 |
| Inventory Alerts | Low stock notifications | P2 |

#### 3.2.4 Order Status Flow
```
┌─────────┐    ┌───────────┐    ┌───────────┐    ┌───────┐    ┌───────────┐
│ Pending │ →  │ Confirmed │ →  │ Preparing │ →  │ Ready │ →  │ Collected │
└─────────┘    └───────────┘    └───────────┘    └───────┘    └───────────┘
     │
     ↓
┌───────────┐
│ Cancelled │
└───────────┘
```

#### 3.2.5 Menu Categories
- Breakfast
- Lunch
- Dinner
- Snacks
- Beverages
- Desserts

---

### 3.3 Module 3: Bus Tracking

#### 3.3.1 Student Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Live Map View | Interactive map showing all active buses | P0 |
| View All Routes | List of all bus routes with stops | P0 |
| Bus ETA | Estimated arrival time at stops | P0 |
| Route Details | Stops, timings, bus number | P0 |
| Delay Notifications | Alerts for delays/cancellations | P1 |
| Save Favorites | Quick access to preferred routes | P2 |

#### 3.3.2 Transport Staff/Driver Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Share Location | GPS location sharing while on route | P0 |
| Report Delay | Notify students of delays | P0 |
| Update Status | Mark bus as active/delayed/cancelled | P0 |
| View Route | Current assigned route details | P0 |

#### 3.3.3 Admin Features
| Feature | Description | Priority |
|---------|-------------|----------|
| Manage Routes | Create/edit bus routes and stops | P0 |
| Manage Buses | Add/edit bus details, assign drivers | P0 |
| Set Schedules | Define departure times | P0 |
| Broadcast Alerts | Send notifications to all students | P1 |
| Analytics | Ridership data, on-time performance | P2 |

#### 3.3.4 Bus Status Types
- **Active**: Bus is running on schedule
- **Delayed**: Bus is running behind schedule
- **Cancelled**: Service cancelled for the day
- **Completed**: Route completed for the day

---

## 4. Technical Architecture

### 4.1 Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, shadcn/ui |
| **State Management** | TanStack Query (React Query) |
| **Routing** | React Router v6 |
| **Backend** | Lovable Cloud (Supabase) |
| **Database** | PostgreSQL |
| **Authentication** | Supabase Auth |
| **Real-time** | Supabase Realtime |
| **File Storage** | Supabase Storage |
| **Maps** | (To be integrated - Mapbox/Google Maps) |

### 4.2 System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            CLIENT (Browser)                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   React     │  │  TanStack   │  │   Router    │  │   Tailwind  │    │
│  │   Components│  │   Query     │  │             │  │   CSS       │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         LOVABLE CLOUD (Supabase)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   Auth      │  │  Database   │  │  Realtime   │  │   Storage   │    │
│  │   (JWT)     │  │  (Postgres) │  │  (WebSocket)│  │   (S3)      │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
│  ┌─────────────┐  ┌─────────────┐                                       │
│  │   Edge      │  │    RLS      │                                       │
│  │  Functions  │  │  Policies   │                                       │
│  └─────────────┘  └─────────────┘                                       │
└─────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Database Schema

#### 4.3.1 Core Tables

**profiles**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | References auth.users |
| email | text | User email |
| full_name | text | Display name |
| phone | text | Contact number |
| hostel_block | text | Hostel block (A, B, C, etc.) |
| room_number | text | Room number |
| avatar_url | text | Profile picture URL |
| created_at | timestamp | Account creation time |
| updated_at | timestamp | Last update time |

**user_roles**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | References auth.users |
| role | app_role | Enum: student, maintenance_staff, canteen_staff, transport_staff, admin |
| created_at | timestamp | Role assignment time |

**maintenance_complaints**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Submitter's user ID |
| title | text | Complaint title |
| description | text | Detailed description |
| category | complaint_category | Enum: water, electrical, cleaning, food, furniture, other |
| status | complaint_status | Enum: pending, assigned, in_progress, resolved, closed |
| hostel_block | text | Location block |
| room_number | text | Room number |
| priority | integer | 1-5 priority level |
| assigned_to | uuid | Assigned staff member |
| resolution_notes | text | Fix description |
| created_at | timestamp | Submission time |
| updated_at | timestamp | Last update time |

**complaint_images**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| complaint_id | uuid | References maintenance_complaints |
| image_url | text | Storage URL |
| created_at | timestamp | Upload time |

**menu_items**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | Item name |
| description | text | Item description |
| price | numeric | Price in INR |
| category | text | Food category |
| image_url | text | Item image URL |
| is_available | boolean | Availability status |
| preparation_time | integer | Prep time in minutes |
| created_at | timestamp | Created time |
| updated_at | timestamp | Last update time |

**canteen_orders**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Customer user ID |
| status | order_status | Enum: pending, confirmed, preparing, ready, collected, cancelled |
| total_amount | numeric | Order total in INR |
| pickup_time | timestamp | Requested pickup time |
| notes | text | Special instructions |
| created_at | timestamp | Order placement time |
| updated_at | timestamp | Last update time |

**order_items**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_id | uuid | References canteen_orders |
| menu_item_id | uuid | References menu_items |
| quantity | integer | Item quantity |
| price | numeric | Price at order time |
| created_at | timestamp | Created time |

**bus_routes**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| route_number | text | Route identifier (R1, R2, etc.) |
| route_name | text | Display name |
| stops | jsonb | Array of stop details |
| schedule | jsonb | Departure times |
| is_active | boolean | Route status |
| created_at | timestamp | Created time |
| updated_at | timestamp | Last update time |

**buses**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| bus_number | text | Vehicle number |
| route_id | uuid | References bus_routes |
| driver_id | uuid | Assigned driver |
| capacity | integer | Seating capacity |
| status | bus_status | Enum: active, delayed, cancelled, completed |
| current_latitude | numeric | GPS latitude |
| current_longitude | numeric | GPS longitude |
| last_location_update | timestamp | Last GPS update |
| created_at | timestamp | Created time |
| updated_at | timestamp | Last update time |

**notifications**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Recipient user ID |
| title | text | Notification title |
| message | text | Notification body |
| type | text | maintenance, canteen, transport, system |
| is_read | boolean | Read status |
| metadata | jsonb | Additional data |
| created_at | timestamp | Sent time |

### 4.4 Security Model

#### 4.4.1 Row Level Security (RLS)
All tables have RLS enabled with policies based on:
- User ownership (users can only access their own data)
- Role-based access (staff can access relevant module data)
- Admin override (admins have full access)

#### 4.4.2 Authentication
- Email/password authentication
- Auto-confirm enabled for development
- Session-based JWT tokens
- Automatic profile creation on signup

---

## 5. User Interface Specifications

### 5.1 Design System

#### 5.1.1 Color Palette
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| --background | 0 0% 100% | 0 0% 7% | Page background |
| --foreground | 0 0% 9% | 0 0% 95% | Primary text |
| --primary | 220 70% 50% | 220 70% 50% | Primary actions |
| --maintenance | 38 92% 50% | 38 92% 50% | Maintenance module accent |
| --canteen | 142 71% 45% | 142 71% 45% | Canteen module accent |
| --transport | 199 89% 48% | 199 89% 48% | Transport module accent |

#### 5.1.2 Typography
- **Font Family**: System fonts (Inter, SF Pro, etc.)
- **Headings**: 
  - H1: 2.25rem (36px), bold
  - H2: 1.5rem (24px), semibold
  - H3: 1.25rem (20px), semibold
- **Body**: 1rem (16px), regular
- **Small**: 0.875rem (14px), regular

#### 5.1.3 Spacing
- Base unit: 4px
- Component padding: 16px (4 units)
- Section gaps: 32px (8 units)
- Page padding: 24px mobile, 48px desktop

### 5.2 Screen Layouts

#### 5.2.1 Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│  Sidebar (collapsible)  │          Main Content            │
│  ┌───────────────────┐  │  ┌───────────────────────────┐   │
│  │ 🏠 Dashboard      │  │  │ Good morning, Priya! 👋   │   │
│  │ 🔧 Maintenance    │  │  │ Here's what's happening   │   │
│  │ 🍽️ Canteen        │  │  └───────────────────────────┘   │
│  │ 🚌 Bus Tracking   │  │                                   │
│  │ 🔔 Notifications  │  │  ┌─────────┐ ┌─────────┐ ┌─────┐ │
│  │ ⚙️ Settings       │  │  │Report   │ │Order    │ │Track│ │
│  │                   │  │  │Issue    │ │Food     │ │Bus  │ │
│  │                   │  │  └─────────┘ └─────────┘ └─────┘ │
│  │ 🚪 Sign Out       │  │                                   │
│  └───────────────────┘  │  ┌───────────────────────────────┐│
│                         │  │    Campus Services Grid       ││
│                         │  │  ┌─────┐ ┌─────┐ ┌─────┐     ││
│                         │  │  │Maint│ │Cantn│ │ Bus │     ││
│                         │  │  └─────┘ └─────┘ └─────┘     ││
│                         │  └───────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

#### 5.2.2 Mobile Layout
```
┌─────────────────────┐
│  ☰  MyCampus   🔔  │
├─────────────────────┤
│                     │
│   [Content Area]    │
│                     │
│                     │
│                     │
│                     │
├─────────────────────┤
│ 🏠  🔧  🍽️  🚌  ⚙️  │
└─────────────────────┘
```

---

## 6. Non-Functional Requirements

### 6.1 Performance
| Metric | Target |
|--------|--------|
| Initial page load | < 3 seconds |
| Time to interactive | < 5 seconds |
| API response time | < 500ms |
| Real-time update latency | < 1 second |
| Lighthouse score | > 80 |

### 6.2 Scalability
- Support 10,000+ concurrent users
- Handle 1,000+ orders per hour during peak
- Store 100,000+ maintenance records

### 6.3 Availability
- 99.9% uptime target
- Graceful degradation on service failures
- Offline support for viewing cached data

### 6.4 Security
- All data encrypted in transit (HTTPS/WSS)
- Row Level Security on all tables
- Role-based access control
- Session timeout after 24 hours
- No sensitive data in local storage

### 6.5 Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatible
- Color contrast ratio > 4.5:1

### 6.6 Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile: iOS Safari, Chrome for Android

---

## 7. Implementation Phases

### Phase 1: Foundation ✅
- [x] Project setup with React + Vite
- [x] Lovable Cloud integration
- [x] Database schema creation
- [x] Authentication system
- [x] User roles and profiles
- [x] Dashboard layout
- [x] Navigation system

### Phase 2: Maintenance Module 🚧
- [x] Complaint submission form
- [x] Image upload functionality
- [x] Complaint list view
- [ ] Status filtering and search
- [ ] Staff assignment interface
- [ ] Admin analytics dashboard

### Phase 3: Canteen Module 🚧
- [x] Menu display
- [x] Category filtering
- [x] Cart functionality (partial)
- [ ] Order placement
- [ ] Order tracking
- [ ] Staff order management
- [ ] Menu management (admin)

### Phase 4: Bus Tracking Module 📋
- [x] Route list display
- [x] Bus information cards
- [ ] Interactive map integration
- [ ] Live GPS tracking
- [ ] ETA calculations
- [ ] Driver location sharing
- [ ] Admin route management

### Phase 5: Polish & Launch 📋
- [ ] Push notifications
- [ ] Performance optimization
- [ ] Comprehensive testing
- [ ] Documentation
- [ ] User onboarding flow
- [ ] Production deployment

---

## 8. Success Metrics

### 8.1 Key Performance Indicators (KPIs)

| Metric | Target | Measurement |
|--------|--------|-------------|
| User Adoption | 80% of students | Monthly active users |
| Complaint Resolution Time | < 48 hours | Average time to resolve |
| Order Fulfillment | < 15 minutes | Average prep + pickup time |
| Bus Tracking Accuracy | > 95% | GPS update success rate |
| User Satisfaction | > 4.0/5.0 | In-app feedback rating |
| App Crashes | < 0.1% | Error rate per session |

### 8.2 Business Metrics
- Reduction in manual complaint handling: 60%
- Decrease in canteen queue times: 50%
- Improvement in bus schedule adherence: 30%

---

## 9. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| GPS inaccuracy indoors | Medium | High | Use WiFi positioning as fallback |
| Peak hour server load | High | Medium | Auto-scaling, query optimization |
| User adoption resistance | High | Medium | Incentive programs, training sessions |
| Data privacy concerns | High | Low | Transparent policies, minimal data collection |
| Driver not sharing location | Medium | Medium | Mandate during active routes |

---

## 10. Future Enhancements (v2.0+)

- **Payment Integration**: Online payment for canteen orders
- **Laundry Module**: Schedule and track laundry pickups
- **Events Calendar**: Campus events and academic schedule
- **Lost & Found**: Report and claim lost items
- **Study Room Booking**: Reserve library/study rooms
- **Attendance Tracking**: QR-based class attendance
- **Emergency SOS**: One-tap emergency alerts
- **AI Chatbot**: Self-service query resolution

---

## 11. Appendix

### 11.1 Glossary
| Term | Definition |
|------|------------|
| RLS | Row Level Security - database access control |
| JWT | JSON Web Token - authentication mechanism |
| ETA | Estimated Time of Arrival |
| PWA | Progressive Web App |
| CRUD | Create, Read, Update, Delete operations |

### 11.2 References
- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui Components](https://ui.shadcn.com)

---

*This document is maintained by the MyCampus development team and should be updated with each significant product change.*
