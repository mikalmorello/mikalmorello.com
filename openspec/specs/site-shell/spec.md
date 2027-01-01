# site-shell Specification

## Purpose

Navigation, direct links, old addresses and deployment of the static site.

## Requirements

### Requirement: Navigation
Every page SHALL have a menu with Home, Projects and Contact that closes when a page is opened.

#### Scenario: Choosing a page
- **WHEN** a visitor selects a menu item
- **THEN** that page opens at the top with the menu closed

### Requirement: Direct links open
Every page's address SHALL answer normally when loaded directly, not as a missing page.

#### Scenario: New page
- **WHEN** a page is added to the app
- **THEN** it is also added to `scripts/pages-routes.mjs`, so its address loads directly

### Requirement: Old addresses keep working
Addresses from the earlier site that end in `.html` SHALL open the same page.

#### Scenario: Old contact link
- **WHEN** a visitor opens `/contact.html`
- **THEN** the contact page opens and the address reads `/contact`

### Requirement: Automated deploy
The site SHALL be built and deployed to GitHub Pages on every push to `main`.

#### Scenario: Failing build
- **WHEN** the build fails
- **THEN** the site already online stays as it was
