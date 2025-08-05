# Security Policy

## Supported Versions

We release patches to fix security vulnerabilities. Which versions are eligible for such patches depends on the CVSS v3.0 Rating:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Sai Institute website seriously. If you believe you have found a security vulnerability, please report it to us as described below.

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to:

**Email**: security@saiinstitute.com

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

Please include the requested information listed below (as much as you can provide) to help us better understand the nature and scope of the possible issue:

### Required Information

- **Type of issue** (buffer overflow, SQL injection, cross-site scripting, etc.)
- **Full paths of source file(s) related to the vulnerability**
- **The location of the affected source code** (tag/branch/commit or direct URL)
- **Any special configuration required to reproduce the issue**
- **Step-by-step instructions to reproduce the issue**
- **Proof-of-concept or exploit code** (if possible)
- **Impact of the issue**, including how an attacker might exploit it

This information will help us triage your report more quickly.

## Preferred Languages

We prefer all communications to be in English.

## Disclosure Policy

When we receive a security bug report, we will:

1. **Confirm the problem** and determine the affected versions.
2. **Audit code** to find any similar problems.
3. **Prepare fixes** for all supported versions. These fixes will be released as fast as possible to the public.

## Comments on this Policy

If you have suggestions on how this process could be improved, please submit a pull request.

## Security Best Practices

### For Contributors

- Never commit sensitive information (API keys, passwords, etc.)
- Use environment variables for configuration
- Follow secure coding practices
- Keep dependencies updated
- Review code for security vulnerabilities

### For Users

- Keep your browser updated
- Use HTTPS when accessing the website
- Report any suspicious activity
- Don't share sensitive information in public channels

## Security Features

Our website implements several security measures:

- **HTTPS**: All communications are encrypted
- **Content Security Policy**: Prevents XSS attacks
- **Input Validation**: All user inputs are validated
- **Secure Headers**: Security headers are implemented
- **Regular Updates**: Dependencies are regularly updated

## Responsible Disclosure

We appreciate security researchers who:

- Report vulnerabilities privately
- Give us reasonable time to fix issues
- Don't exploit vulnerabilities for personal gain
- Follow responsible disclosure practices

## Recognition

Security researchers who responsibly disclose vulnerabilities will be:

- Listed in our security acknowledgments
- Given credit in our security advisories
- Recognized for their contributions

---

**Thank you for helping keep our website secure! 🔒** 