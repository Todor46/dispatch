# Dispatch - Taxi Order Management System

## Functional Specification v1.0

---

## 1. Project Overview

**Dispatch** is a React-based web application for managing taxi orders and monitoring active trips. The system provides an efficient interface for creating orders with a vim-inspired navigation system optimized for speed and keyboard-driven workflows.

### 1.1 Core Objectives
- Fast, keyboard-driven order entry
- Compact UI to maximize visible data
- Intuitive vim-like modal interaction (command/insert modes)
- Real-time overview of active trips
- Minimal mouse dependency for power users

---

## 2. System Architecture

### 2.1 Technology Stack
- **Frontend**: React
- **Backend**: Mocked (initial phase)
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Fuzzy Search**: Fuse.js (for field navigation and address autocomplete)
- **Data Persistence**: localStorage (for form drafts)
- **Future - Search Engine**: Typesense (production address search)

### 2.2 Application Structure
```
/src
  /components
    /Order
    /TripOverview
  /services
    /mockApi
  /contexts
  /hooks
  /utils
```

---

## 3. Order Page - Detailed Specification

### 3.1 Visual Design Principles

#### 3.1.1 Compact Form Layout
- **Default State**: Each field displays as a label-value pair in a compact row
- **Focused State**: Field expands to show full input control
- **Goal**: Maximize number of visible fields on screen simultaneously
- **Layout**: Single column or multi-column grid depending on screen size

#### 3.1.2 Field States
1. **Collapsed** (default)
   - Shows: `Label: Value`
   - Height: Minimal (e.g., 24-32px)
   - Interaction: Click or navigate to focus

2. **Focused/Expanded**
   - Shows: Full input field with label above or inline
   - Height: Standard input height (e.g., 40-48px)
   - Interaction: Active editing enabled

3. **Filled**
   - Shows: `Label: Value` with visual indicator (e.g., checkmark, different color)
   - Height: Same as collapsed
   - Interaction: Can be re-focused for editing

### 3.2 Modal Navigation System

The order form implements a **vim-inspired dual-mode navigation**:

#### 3.2.1 Command Mode
**Purpose**: Fast field navigation via fuzzy search

**Activation**:
- Press `Escape` from any state

**Behavior**:
- User types search query (e.g., "pickaddr", "phone", "dest")
- System performs fuzzy/substring matching against field names
- As user types, system narrows down matches
- When single unambiguous match found, field gets highlighted/pre-selected
- Visual indicator shows current mode (e.g., "COMMAND" label, different background)

**Exit Command Mode**:
- Press `Enter` or `Space`: Focus matched field and enter Insert Mode
- Press `Escape`: Clear search, remain in Command Mode

**Search Matching Algorithm**:
- Case-insensitive substring matching
- Abbreviation matching (e.g., "pa" matches "pickup address")
- Fuzzy matching (e.g., "pikad" matches "pickup address")
- Priority: Exact match > Starts with > Contains > Fuzzy

**Example Flow**:
```
1. User presses Escape → Command Mode active
2. User types "pick" → Matches: "Pickup Address", "Pickup Time"
3. User types "addr" → Single match: "Pickup Address"
4. Field highlights automatically
5. User presses Enter → Focus "Pickup Address", enter Insert Mode
6. User can now type the address
```

#### 3.2.2 Insert Mode
**Purpose**: Edit field values and navigate between fields

**Activation**:
- Press `Enter` or `Space` on a focused field (from Command Mode)
- Click on a field
- Tab navigation to a field

**Behavior**:
- Selected field is editable
- Standard input behavior (type, delete, select, etc.)
- Visual indicator shows current mode (e.g., "INSERT" label)

**Navigation in Insert Mode**:
- `Tab`: Move to next field
- `Shift + Tab`: Move to previous field
- Field remains in Insert Mode
- `Arrow Up/Down`: Navigate autocomplete suggestions (for address fields)
- `Enter`: Select first autocomplete suggestion (if dropdown is open) or move to next field

**Exit Insert Mode**:
- Press `Escape`: Return to Command Mode, blur current field, close autocomplete dropdown

**Autocomplete Behavior** (for address fields):
- Fuzzy search matching on user input
- Real-time filtering as user types
- First suggestion automatically highlighted
- `Enter` key selects first highlighted suggestion
- `Arrow keys` allow manual selection of other suggestions

**Example Flow**:
```
1. Field is focused via Command Mode → Insert Mode active
2. User types address value
3. User presses Tab → Next field focused, Insert Mode continues
4. User presses Escape → Command Mode active, current field blurs
```

**Example Autocomplete Flow (Address Fields)**:
```
1. User focuses "Pickup Address" field → Insert Mode active
2. User types "cntrl stat" (typo for "central station")
3. Autocomplete dropdown shows fuzzy matches:
   - "Central Train Station" (first/highlighted)
   - "Central Bus Station"
   - "City Central Plaza"
4. User presses Enter → "Central Train Station" selected automatically
5. Field populated, cursor moves to next field
```

### 3.3 Order Form Fields

**Required Fields**:
1. **Pickup Address**
   - Type: Text input with autocomplete
   - Autocomplete source: Mock address data (internal API)
   - Searchable as: "pickup", "pick", "from", "start", "pa"

2. **Destination Address**
   - Type: Text input with autocomplete
   - Autocomplete source: Mock address data (internal API)
   - Searchable as: "destination", "dest", "to", "end", "da"

3. **Passenger Name**
   - Type: Text input
   - Searchable as: "passenger", "name", "pax", "pn"

4. **Passenger Phone**
   - Type: Tel input
   - Searchable as: "phone", "number", "mobile", "tel", "pp"

5. **Pickup Time**
   - Type: DateTime picker
   - Default: Current time
   - Searchable as: "time", "pickup time", "when", "pt"

**Optional Fields**:
6. **Vehicle Type**
   - Type: Select/Dropdown
   - Options: Standard, Premium, Van, Accessible
   - Searchable as: "vehicle", "car", "type", "vt"

7. **Payment Method**
   - Type: Select/Dropdown
   - Options: Cash, Card, Corporate Account
   - Searchable as: "payment", "pay", "method", "pm"

8. **Notes**
   - Type: Textarea
   - Searchable as: "notes", "comments", "remarks", "note"

9. **Price**
   - Type: Number input
   - Searchable as: "price", "cost", "fare", "amount"

### 3.4 Form Actions

**Primary Actions**:
- **Submit Order** (Button or keyboard shortcut in Command Mode)
- **Clear Form** (Reset all fields)
- **Save Draft** (Optional: for later completion)

**Keyboard Shortcuts (in Command Mode)**:
- `Ctrl/Cmd + S`: Submit order
- `Ctrl/Cmd + R`: Reset form
- `Escape`: Clear search/return to neutral Command Mode

---

## 4. Trip Overview Page

### 4.1 Purpose
Display real-time status of active taxi trips

### 4.2 Features (Phase 1)
- List of active trips
- Trip details: order ID, pickup, destination, driver, status, time
- Status indicators: Assigned, En Route to Pickup, Passenger Onboard, Completed
- Basic filtering and sorting

### 4.3 Future Enhancements
- Map view integration
- Live location tracking
- Trip timeline
- Driver communication

---

## 5. Mock Backend Specification

### 5.1 Mock Data Structures

**Order Object**:
```javascript
{
  id: string,
  pickupAddress: string,
  destinationAddress: string,
  passengerName: string,
  passengerPhone: string,
  pickupTime: Date,
  vehicleType: string,
  paymentMethod: string,
  notes: string,
  price: number,
  status: 'pending' | 'assigned' | 'active' | 'completed',
  createdAt: Date
}
```

### 5.2 Mock API Methods

**Order Management**:
- `createOrder(orderData)`: Create new order
- `getOrders()`: Retrieve all orders
- `getActiveTrips()`: Retrieve active trips
- `updateOrder(id, updates)`: Update order details
- `cancelOrder(id)`: Cancel an order

**Address Autocomplete**:
- `searchAddresses(query)`: Search addresses by query string with fuzzy matching
  - Returns array of ranked address suggestions (best matches first)
  - Uses Fuse.js for fuzzy search algorithm
  - Supports typo tolerance and partial matching
  - Mock data includes common street names, landmarks, and locations
  - Simulates API response delay (100-200ms) for realistic behavior
  - **Future**: Will be replaced with Typesense for production-grade search

### 5.3 Mock Address Data
The mock API will include a predefined list of addresses:
- Residential addresses (streets, neighborhoods)
- Commercial locations (shopping centers, offices)
- Landmarks (airports, train stations, hotels)
- Common pickup/dropoff points

Example addresses:
- "123 Main Street, Downtown"
- "Central Train Station"
- "City Airport Terminal 1"
- "Grand Hotel, 45 Park Avenue"
- "Tech Plaza Office Building"

---

## 6. User Workflows

### 6.1 Creating a New Order (Power User Flow)

1. User arrives at Order page
2. Press `Escape` → Enter Command Mode
3. Type "pick" → Field "Pickup Address" highlighted
4. Press `Enter` → Insert Mode, focus on Pickup Address
5. Type address value
6. Press `Escape` → Command Mode
7. Type "dest" → Field "Destination Address" highlighted
8. Press `Enter` → Insert Mode
9. Type destination value
10. Press `Escape` → Command Mode
11. Type "phone" → Field "Passenger Phone" highlighted
12. Press `Enter` → Insert Mode
13. Enter phone number
14. Press `Escape` → Command Mode
15. Press `Ctrl + S` → Submit order

**Estimated time for experienced user**: 15-30 seconds

### 6.2 Creating a New Order (Standard User Flow)

1. User arrives at Order page
2. Click on Pickup Address field → Insert Mode
3. Type address
4. Tab to next field (Destination)
5. Type destination
6. Continue tabbing and filling fields
7. Click Submit button

---

## 7. Success Metrics

### 7.1 Performance Goals
- Order creation time: < 30 seconds for power users
- Fuzzy search response time: < 50ms
- Form validation feedback: Real-time

### 7.2 Usability Goals
- Zero mouse clicks required for order creation
- Intuitive mode switching (clear visual feedback)
- Error recovery: Easy to correct mistakes

---

## 8. Future Considerations

### 8.1 Phase 2 Features
- Driver assignment interface
- Route optimization
- Multiple order batch creation
- Order templates for frequent routes
- Keyboard shortcut customization
- Typesense integration for scalable address search
- Real geocoding integration (Google Maps/Mapbox)

### 8.2 Phase 3 Features
- Real backend integration
- User authentication and roles
- Analytics dashboard
- Mobile responsive design
- Accessibility compliance (WCAG 2.1)

---

## 9. Technical Considerations

### 9.1 Browser Compatibility
- Chrome/Edge (Chromium): Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

### 9.2 Performance Requirements
- Initial load time: < 2 seconds
- Form interaction response: < 100ms
- Smooth animations (60fps)

### 9.3 Accessibility
- Keyboard navigation (essential)
- Screen reader support (future)
- Focus indicators
- Color contrast compliance

---

## 10. Technical Decisions

### 10.1 Confirmed Choices

1. **Search Algorithm**: Fuse.js
   - Lightweight fuzzy-search library
   - Used for both field navigation (Command Mode) and address autocomplete
   - Well-maintained and documented
   - Configurable scoring and matching algorithms
   - Supports threshold-based matching and typo tolerance
   - **Future**: Address search will migrate to Typesense for production scalability

2. **Styling**: Tailwind CSS
   - Utility-first CSS framework
   - Rapid development with consistent design system
   - Built-in responsive design utilities
   - Small production bundle with purging

3. **State Management**: Zustand
   - Lightweight alternative to Redux
   - Simple API with minimal boilerplate
   - Built-in TypeScript support
   - Sufficient for application scope

4. **Address Autocomplete**: Mock internal API with fuzzy search (no third-party services)
   - Autocomplete functionality with mock address data
   - Internal mock API simulating address search using Fuse.js
   - Fuzzy matching supports typos and partial input
   - Enter key automatically selects first (best) suggestion
   - Predefined list of common addresses and landmarks
   - **Future Phase**: Migrate to Typesense for production search
   - **Future Phase**: Integration with Google Maps/Mapbox API for real geocoding

5. **Data Persistence**: localStorage
   - Form drafts auto-save to localStorage
   - Recover unsaved work on page reload
   - Clear on successful submission

6. **Multi-language Support**: Not required for Phase 1
   - English only
   - Future: i18n support in later phases

---

## Appendix A: Field Search Aliases

| Field Name | Search Aliases |
|------------|----------------|
| Pickup Address | pickup, pick, from, start, pa, pickaddr |
| Destination Address | destination, dest, to, end, da, destaddr |
| Passenger Name | passenger, name, pax, pn |
| Passenger Phone | phone, number, mobile, tel, pp |
| Pickup Time | time, pickup time, when, pt |
| Vehicle Type | vehicle, car, type, vt |
| Payment Method | payment, pay, method, pm |
| Notes | notes, comments, remarks, note |
| Price | price, cost, fare, amount |

---

**Document Version**: 1.0
**Last Updated**: 2026-03-03
**Status**: Approved
