# Abenoja Boarding House Room Finder

**Development of an Interactive Web-Based Room Finder Prototype for Abenoja Boarding House**

IT101 – BRFV1 Final Project Documentation

- **Group name:** SOLOSPHERE
- **Submitted by:** Johnny Mar Pasigna Edem
- **Submitted to:** Mr. Ronnel O. Cacho
- **Live prototype:** [https://finalprojectit101.netlify.app](https://finalprojectit101.netlify.app)

## Table of Contents

1. [Introduction](#1-introduction)
2. [Project Overview](#2-project-overview)
3. [Features and Functionality](#3-features-and-functionality)
4. [User Interface and Design](#4-user-interface-and-design)
5. [Application of HCI Principles](#5-application-of-hci-principles)
6. [System Demonstration](#6-system-demonstration)
7. [Company Interview and System Requirements](#7-company-interview-and-system-requirements)
8. [Company Presentation and Feedback](#8-company-presentation-and-feedback)
9. [Technologies and Project Files](#9-technologies-and-project-files)
10. [Installation and Setup](#10-installation-and-setup)
11. [How to Use the Application](#11-how-to-use-the-application)
12. [Conclusion](#12-conclusion)
13. [Group Members and Contributions](#13-group-members-and-contributions)

## 1. Introduction

### About the Project

The Abenoja Boarding House Room Finder is an interactive web-based prototype that helps prospective tenants find an available bed space and helps the boarding house administrator keep bed availability up to date. It is a Human–Computer Interaction (HCI) prototype built with plain HTML, CSS and JavaScript.

The boarding house has 13 rooms with a total of 72 beds, offered at ₱1,500 per bed per month.

| Room type | Room numbers | Beds per room | Total beds |
|---|---|---|---|
| Male | 1, 3, 7 | 4 | 12 |
| Female | 2, 4, 5, 6, 8, 9, 10, 11, 12, 13 | 6 | 60 |
| **Total** | **13 rooms** | | **72** |

### Purpose

The purpose of the project is to let guests check bed availability and send an inquiry online, and to give the administrator one workspace for viewing occupancy, changing the status of each bed and managing guest inquiries.

### Problem Addressed

Without an online room finder, a prospective tenant has to visit or call the boarding house just to ask whether a bed is still available. The administrator has to answer the same question each time and keep track of 72 beds and every inquiry. The project addresses this by showing the status of every bed on one page and collecting inquiries in one list.

## 2. Project Overview

### Proposed Solution

The proposed solution is a single website with two parts:

- **Guest page:** shows every room, its vacant beds and an inquiry form.
- **Administrator workspace:** opened after logging in, shows the occupancy overview, room management and guest inquiries.

Both parts use the same saved data, so a change made by the administrator is shown on the guest page.

### General Objective

To design and develop an interactive web-based prototype that lets guests check bed availability and send inquiries online, and lets the boarding house administrator manage bed status and guest inquiries in one place.

### Specific Objectives

- Design a guest page that shows the number of rooms, total beds and monthly rate per bed.
- Display a room directory where each room card shows its type, number of bed spaces, vacant beds and the status of every bed.
- Provide search, filter (room type and availability) and sort options so guests can quickly find a room with vacant beds.
- Allow guests to send a bed-space inquiry for a room that still has vacant beds.
- Create an administrator login and workspace with an Overview, Room management and Guest inquiries section.
- Publish the prototype online so it can be opened on a computer or mobile phone.

### Target Users

| User | Needs and use of the system |
|---|---|
| Prospective tenants (guests) | Want to know which rooms have vacant beds, which rooms are male or female, and how much a bed costs, then send an inquiry without visiting or calling. |
| Boarding house administrator | Needs to see total occupancy, update bed statuses and follow up on guest inquiries in one place. |

### Limitations

The project is an interactive prototype, so the following limitations apply:

- **For demonstration only** – It is not yet used for the actual operation of the boarding house.
- **Saved on one browser only** – Bed statuses and inquiries do not appear on another device, and clearing the browser's data resets them.
- **Demonstration login** – The administrator account is a test account. It is not a secure login.
- **Inquiry only** – Submitting an inquiry does not reserve a bed. The administrator must contact the guest to confirm availability.
- **Manual status updates** – A bed's status does not change after an inquiry. The administrator must update it in Room management.
- **Limited room details** – Room photos and amenities are not shown, and the move-in date can only be typed in the optional message.
- **Bed totals only** – The Overview counts vacant, occupied and reserved beds, but does not count occupied and vacant rooms.
- **Sample data** – Sample guest information is used during testing and demonstration.

## 3. Features and Functionality

### Guest

- **Find a Bed:** room cards show the room number, Male or Female label, bed spaces, vacant beds, color-coded bed labels (B1–B6) and monthly rate.
- **Search, filter and sort:** search by room, filter by room type and availability, and sort by room number or most available.
- **Bed-space inquiry:** guests enter their name and contact number, choose a vacant bed and may add a message. Full rooms show a disabled **Full** button.

### Administrator

- **Login:** the workspace opens only after a successful login.
- **Overview:** shows total, vacant, occupied and reserved beds, and a summary table for all 13 rooms.
- **Room management:** each bed can be set to Vacant, Occupied or Reserved.
- **Guest inquiries:** each inquiry can be marked as contacted or deleted after confirmation.

### CRUD Functions

| Function | How it is used |
|---|---|
| Create | Guests submit bed-space inquiries. |
| Read | Room directory, bed statuses, overview totals, occupancy summary and guest inquiries. |
| Update | The administrator changes bed statuses and marks inquiries as contacted. |
| Delete | The administrator deletes inquiries after confirming. |

## 4. User Interface and Design

**Guest navigation:** Find a bed → Inquire → Inquiry form → Submit inquiry

**Administrator navigation:** Admin → Administrator login → Overview / Room management / Guest inquiries → Log out

| Design element | Decision and reason |
|---|---|
| Color | Dark green is used for the navigation bar, banner, side menu and main buttons, on a light background with white cards, so actions are easy to recognize. |
| Room cards | Every room uses the same card layout, so guests can compare rooms without opening separate pages. |
| Bed status colors | Green means vacant, red means occupied and yellow means reserved. |
| Summary first | The banner and Overview cards put the most important numbers at the top. |
| Form controls | Drop-down lists let users choose from valid options instead of typing. |
| Side menu | The three administrator tasks are separated, with the current section highlighted. |
| Responsive layout | The layout adjusts at 850px and 600px screen widths for computers and mobile phones. |

## 5. Application of HCI Principles

| HCI principle | How it was applied |
|---|---|
| Visibility of system status | Vacant counts, bed colors and the room counter show the current state. |
| Feedback | Short pop-up messages confirm actions such as submitting an inquiry or updating a bed. |
| Match with the real world | The system uses familiar words: room, bed, vacant, occupied, reserved and inquire. |
| Consistency | Room cards, colors and button styles are the same across the pages. |
| Error prevention | Full rooms have a disabled button, the form lists only vacant beds, and deleting asks for confirmation. |
| Error recovery | Messages say what went wrong, such as "Incorrect username or password." |
| Recognition rather than recall | Filters, beds and statuses are chosen from lists, and the form shows the selected room, type and rate. |
| User control and freedom | Guests can change the search and filters at any time, and the administrator can change a status again or log out. |
| Flexibility and efficiency | Search, filter and sort let guests go straight to a suitable room. |
| Simple and clear design | Each card shows only type, beds, vacancy and price. |

## 6. System Demonstration

### Guest

1. Open the website. The Find a bed page shows all 13 rooms.
2. Set **Room type** to Female and **Availability** to Has vacant beds.
3. Sort by **Most available**, then search for "Room 6".
4. Select **Inquire** on Room 6.
5. Enter a sample name and number, choose Bed 1 and select **Submit inquiry**.

### Administrator

6. Select **Admin** and enter a wrong password to show the error message.
7. Log in with the test account. The Overview opens.
8. Open **Guest inquiries** and view the new inquiry.
9. Select **Mark contacted**. The label changes to Contacted.
10. Open **Room management** and set Room 6, Bed 1 to Reserved.
11. Return to the Overview and the guest page to see the updated totals.
12. Delete the inquiry and confirm.
13. Select **Log out**.

### Testing Results

| Function | Test description | Status |
|---|---|---|
| Create | A submitted inquiry appears in Guest inquiries with the date, time and "New" label | Passed |
| Read | Room cards, bed statuses, summary cards, occupancy table and inquiries display the saved data | Passed |
| Update | A bed status change updates the Overview and guest page; an inquiry can be marked as contacted | Passed |
| Delete | A deleted inquiry is removed from the list | Passed |
| Search / Filter / Sort | The room list updates based on the selected options | Passed |
| Login / Logout | A wrong password shows an error; Log out closes the workspace | Passed |
| Form validation | An inquiry cannot be submitted without a name and contact number | Passed |

## 7. Company Interview and System Requirements

| Item | Details |
|---|---|
| Business | Abenoja Boarding House (bed-space rental), Ampayon, Butuan City |
| Person interviewed | Caretaker of the boarding house |
| Date and place | October 13, 2026, Abenoja Boarding House |
| Process before the system | Manual. Rooms are checked in person, records or notes are updated by hand, and interested tenants call the landlord to ask about vacant beds. |

### Summary of the Interview

- The boarding house does not use a computerized system for room availability.
- It is hard to track all beds when several tenants move in or out at different times.
- Tenants sometimes inquire about rooms that are already full.
- The same questions about availability, prices and amenities are answered repeatedly.
- Manual updates may not be made immediately.
- The caretaker wants a system that is simple, easy to understand and easy to update.

### Problems and System Requirements

| Problem or need | System requirement | Feature |
|---|---|---|
| Beds are hard to track | Show and update the status of every bed | Room management and Overview |
| Tenants inquire about full rooms | Show the latest vacancy and block inquiries for full rooms | Room cards and disabled Full button |
| The same questions are repeated | Show room type, capacity, vacancy and price online | Find a Bed page |
| Tenants need rooms that match their preferences | Filter by gender and availability | Search, filter and sort |
| Tenants should be able to inquire online | Collect the name, contact number and preferred bed | Inquiry form and Guest inquiries |
| Only authorized persons may update records | Require a login before changes | Administrator login |

## 8. Company Presentation and Feedback

All features were presented to the caretaker at Abenoja Boarding House on October 28, 2026.

### Company Feedback

After testing the Abenoja Boarding House Room Finder, the client appreciated its simple and organized interface. The system makes it easier to view room classifications, bed availability, and rental rates. The administrator dashboard was also useful for monitoring occupancy, updating bed statuses, and managing guest inquiries. The system provides a more convenient way of presenting room information compared to the previous manual process.

### Client's Recommendations

1. **Room Photos and Amenities** – Add actual pictures of each room and information about available facilities and amenities.
2. **Preferred Move-in Date** – Add a separate field in the inquiry form for the preferred move-in date.
3. **Room Occupancy Statistics** – Display the total number of occupied and vacant rooms in the dashboard.
4. **Accessibility Improvement** – Add text labels or a color legend to clearly identify vacant, occupied, and reserved beds.

### Reflection

The system successfully demonstrates how a web-based room finder can make room availability monitoring and guest inquiries more organized. The client appreciated its functionality and ease of use. However, additional improvements such as room photographs, amenities, a separate move-in date field, and enhanced occupancy statistics could make the system more informative. Future development may also focus on text labels or a color legend for the bed statuses to improve accessibility.

## 9. Technologies and Project Files

| Technology or tool | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Layout, colors and responsive design |
| JavaScript | Room data, filters, forms and interactions (no frameworks) |
| Browser localStorage | Saving demonstration data in the browser |
| Visual Studio Code with Live Server | Code editor and local running |
| Netlify | Hosting the live prototype |
| Google Chrome / Microsoft Edge | Viewing the application |

```text
├── index.html    # Page structure and content
├── styles.css    # Layout, colors and responsive design
├── script.js     # Room data, filters, inquiries and admin functions
└── README.md     # Project documentation
```

### Data Structure

Data is saved in the browser under the key `abenojaPrototypeStateV1`.

| Data list | Description |
|---|---|
| Rooms | Room number, type (Male/Female) and beds |
| Beds | Bed number and status (Vacant, Occupied or Reserved) |
| Inquiries | ID, guest name, contact number, room, bed, message, date and status (New or Contacted) |

## 10. Installation and Setup

**Requirement:** a modern web browser. No other installation is needed.

1. Select **Code > Download ZIP** on GitHub and extract it, or clone the repository:

   ```bash
   git clone https://github.com/Johnnymaredem/abenoja-boarding-house.git
   ```

2. Keep `index.html`, `styles.css` and `script.js` in the same folder.
3. Open `index.html` in Chrome or Edge, or open the folder in Visual Studio Code and run it with the **Live Server** extension.

You can also open the [live prototype](https://finalprojectit101.netlify.app) online.

## 11. How to Use the Application

### As a Guest

1. Open the **Find a bed** page.
2. Search, filter or sort the rooms.
3. Select **Inquire** on a room with vacant beds.
4. Enter your name and contact number, and choose a preferred bed.
5. Select **Submit inquiry**.

### As an Administrator

1. Select **Admin** and log in with the test account:
   - **Username:** `admin`
   - **Password:** `admin123`
2. Use **Overview** to see the occupancy summary.
3. Use **Room management** to change the status of a bed.
4. Use **Guest inquiries** to mark inquiries as contacted or delete them.
5. Select **Log out** when finished.

## 12. Conclusion

The Abenoja Boarding House Room Finder is a working interactive prototype published online. Guests can see which of the 72 beds in 13 rooms are available and send an inquiry, while the administrator can monitor occupancy, update bed statuses and manage inquiries in one workspace.

**Benefits**

- Guests can check availability and price without visiting or calling first.
- Guests can send an inquiry for a specific room and bed.
- The administrator sees occupancy totals without counting beds by hand.
- Inquiries are kept in one list, with a label showing who has already been contacted.

**Possible improvements**

- Show room photos and amenities.
- Add a move-in date field to the inquiry form.
- Show the number of occupied and vacant rooms in the Overview.
- Add a legend or text label to the bed status colors.

## 13. Group Members and Contributions

| Name | Contribution |
|---|---|
| Johnny Mar Pasigna Edem | Sole member: company interview, interface design, coding, testing, documentation and video presentation |
