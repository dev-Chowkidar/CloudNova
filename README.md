# Cloud Showcase

Static website hosting on AWS using a private Amazon S3 bucket and Amazon CloudFront with Origin Access Control (OAC).

## Overview

- Private S3 bucket in ap-south-1 (Mumbai), Block Public Access ON
- CloudFront distribution is the only public entry point
- HTTPS using the default *.cloudfront.net certificate
- No custom domain, no Route 53, no ACM (paper design in the report only)

Live URL: (to be added after Step 8)

## Team

| Member | Name | Role |
|---|---|---|
| M1 | Prasun Bhowmick | Frontend Developer |
| M2 | Manjish Ghatak | IAM, Cost-Guard and Security Headers Engineer |
| M3 | Pratik Rout | IAM, Cost-Guard and Security Headers Engineer |
| M4 | Nilabha Mukherjee | S3 and Permissions Engineer |
| M5 | Omkar Das | CloudFront Engineer |
| M6 | Priti Roy | QA, Security and Performance Lead |

## Repository structure

    website/    the static site (uploaded to S3)
      css/
      js/
      assets/images/
    docs/
      screenshots/    evidence for the report
      diagrams/       architecture diagram

## Rules

- Run git pull before you start work and before every push.
- M1 edits website/ only. M6 edits docs/ and README.md.
- Never commit passwords, access keys or .csv credential files.

## Status

- [x] Step 0: Account preparation
- [ ] Step 1: Repository and structure
