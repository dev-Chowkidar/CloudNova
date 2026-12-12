# CloudNova

A static website hosted with **AWS Amplify Hosting** and served over HTTPS.

## Overview

- Plain HTML5, CSS3 and JavaScript, with no frameworks
- Deployed by uploading a .zip file to AWS Amplify Hosting (no Git connection and no build step)
- Served over HTTPS on the default web address that Amplify provides
- Amplify app region: Asia Pacific (Mumbai)
- No custom domain or database added

Live URL: https://cloudnova.amplify.app

## Pages

- index.html: home page
- about.html: the team
- architecture.html: how the site is hosted and delivered
- contact.html: contact by email
- 404.html: custom error page

## Repository structure

    website/    the static site (zipped and uploaded to Amplify)
      css/
      js/
      assets/images/
    docs/
      screenshots/    evidence for the report
      diagrams/       architecture diagram

## Team

| Member | Name | Role |
|---|---|---|
| M1 | Prasun Bhowmick | Frontend |
| M2 | Nilabha Mukherjee | Deployment |
| M3 | Omkar Das | Security Analyst |
| M4 | Manjish Ghatak | Cloud Account Manager |
| M5 | Pratik Rout | Cloud Account Manager |
| M6 | Priti Roy | Performance Review |

## How to update the live site

1. Edit the files in the website folder.
2. Select everything inside the folder and zip it, so that index.html is at the top level of the zip.
3. Upload the zip as a new deployment in the Amplify console.

## Notes

- Our first plan used a private S3 bucket with CloudFront. AWS account verification for CloudFront was unsuccessful, so we deployed with Amplify Hosting instead.
- Never commit passwords, access keys or credential files.
