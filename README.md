[README.md](https://github.com/user-attachments/files/36564538/README.md)
# SafeLink

SafeLink is a website that checks a link or a text message before you open it and tells you if it looks safe, be careful or dangerous. It also shows the reasons, so people can learn how to spot fake links by themselves.

Live website (front end only): https://gaz-5.github.io/SafeLink/

## Features

- Link checker that gives a result with reasons
- Message checker that finds links and pressure words like "urgent" or "verify" in a pasted message
- QR code picture preview
- Form validation on the log in, sign up and checker forms
- Night and light mode (saved in the browser)
- Blocked links list for the admin (add, view, edit, delete and search)
- Log in and log out with ASP.NET Identity
- Cookies and a session (shown on the Account page)

## How the checker works

The checker is rule based and runs in the browser. It looks for things like:

- no HTTPS
- an IP address instead of a website name
- an @ sign in the link
- short link websites like bit.ly or tinyurl.com
- look-alike letters (xn--), too many parts in the website name, or a very long link
- pressure words in the message

No reasons means safe, one reason means be careful, and two or more means dangerous. It is a guide and can miss new tricks.

## Built with

- HTML, CSS and JavaScript
- ASP.NET Core MVC (.NET 10) and C#
- Entity Framework Core
- SQL Server (LocalDB)
- ASP.NET Core Identity

## Folders

```
index.html, about.html, login.html, signup.html   front-end pages
style.css                                         styles
script.js                                         JavaScript
SafeLink/                                         ASP.NET Core MVC project
  SafeLink/Controllers/                           Home, Account and BlockedLinks controllers
  SafeLink/Models/                                BlockedLink model
  SafeLink/Data/                                  database context and migrations
  SafeLink/Views/                                 pages for blocked links, search and account
  SafeLink/wwwroot/                               copy of the front-end pages
```

## How to run the ASP.NET project

1. Install Visual Studio with the ASP.NET workload and SQL Server Express LocalDB.
2. Open `SafeLink/SafeLink.slnx` in Visual Studio.
3. Open Tools > NuGet Package Manager > Package Manager Console and run:
   ```
   Update-Database
   ```
   This creates the database and the tables.
4. Press Run. The site opens at https://localhost:7201
5. Register an account, log in, then open Blocked Links or Search.

To see only the front end, just open `index.html` in a browser.
