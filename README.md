# Abenoja Boarding House – Room Finder

A web-based room availability and management prototype for Abenoja Boarding House. Guests can browse rooms, check which beds are vacant, and send an inquiry. An administrator can update bed status and manage guest inquiries.

**Live Demo:** [https://finalprojectit101.netlify.app/](https://finalprojectit101.netlify.app/)

## Project Description

Abenoja Boarding House has 13 rooms with 72 bed spaces, priced at ₱1,500 per bed per month. This project presents room and bed availability in one place, so guests can see their options before contacting the boarding house.

| Room type | Room numbers | Beds per room | Total beds |
|---|---|---|---|
| Male | 1, 3, 7 | 4 | 12 |
| Female | 2, 4, 5, 6, 8, 9, 10, 11, 12, 13 | 6 | 60 |
| **Total** | **13 rooms** | | **72** |

## Objectives

- Help guests find a vacant bed space quickly and easily.
- Show the status of every bed as vacant, occupied, or reserved.
- Let guests send an inquiry for a preferred bed without creating an account.
- Give the administrator one place to manage bed status and guest inquiries.
- Apply HCI principles through a clear, consistent, and responsive interface.

## Features

**Guest**

- Room directory with bed status, room type, and price
- Search by room, filter by room type and availability, and sort results
- Inquiry form with preferred bed selection

**Administrator**

- Overview of total, vacant, occupied, and reserved beds
- Bed status management for each room
- Inquiry management: view, mark as contacted, or delete

## Technologies and Tools Used

| Technology or tool | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Layout, colors, and responsive design |
| JavaScript | Room data, filters, forms, and interactions |
| Browser localStorage | Saving demo data in the browser |
| Visual Studio Code | Code editor |
| Live Server extension | Running the project locally |
| Netlify | Hosting the live demo |
| Google Chrome / Microsoft Edge | Viewing the application |

## Project Structure

```text
├── index.html    # Page structure and content
├── styles.css    # Layout, colors, and responsive design
├── script.js     # Room data, filters, inquiries, and admin functions
└── README.md     # Project documentation
```

## Installation and Setup

**Requirements:** a modern web browser. Visual Studio Code with the Live Server extension is recommended.

1. Download the repository: select **Code > Download ZIP** on GitHub, then extract it. You can also clone it:

   ```bash
   git clone https://github.com/Johnnymaredem/abenoja-boarding-house.git
   ```

2. Keep `index.html`, `styles.css`, and `script.js` in the same folder.
3. Open the folder in Visual Studio Code.
4. Install the **Live Server** extension if you do not have it yet.

## How to Run the Application

**Online:** open the [live demo](https://finalprojectit101.netlify.app/) in any modern browser. No installation is needed.

**Locally:**

1. In Visual Studio Code, right-click `index.html` and select **Open with Live Server**.
2. Alternatively, open `index.html` directly in Chrome or Edge.

## How to Use the Application

### As a guest

1. Open the **Find a bed** page.
2. Search, filter, or sort the rooms.
3. Select **Inquire** on a room with vacant beds.
4. Enter your name and contact number, and choose a preferred bed. A message is optional.
5. Select **Submit inquiry**.

### As an administrator

1. Select **Admin** in the top navigation.
2. Log in with the test account:

   - **Username:** `admin`
   - **Password:** `admin123`

3. Use **Overview** to see the occupancy summary.
4. Use **Room management** to set a bed to Vacant, Occupied, or Reserved.
5. Use **Guest inquiries** to mark inquiries as contacted or delete them.

## Group Members and Contributions

| Name | Contributions |
|---|---|
| Johnny Mar Pasigna Edem | Sole member: project planning, interface design, HTML, CSS, and JavaScript development, testing, and documentation |
