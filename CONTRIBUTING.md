# Contributing to Sai Institute Website

Thank you for your interest in contributing to the Sai Institute website! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Types of Contributions

We welcome various types of contributions:

- **Bug Reports**: Report bugs and issues
- **Feature Requests**: Suggest new features or improvements
- **Code Contributions**: Submit code improvements or new features
- **Documentation**: Improve or add documentation
- **Design**: Suggest UI/UX improvements
- **Testing**: Help with testing and quality assurance

### Before You Start

1. **Check existing issues**: Look through existing issues to avoid duplicates
2. **Read the documentation**: Familiarize yourself with the project structure
3. **Set up your environment**: Follow the setup instructions in README.md

## 🚀 Development Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn
- Git

### Local Development

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/sai-institute-website.git
   cd sai-institute-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Use proper indentation (2 spaces)

### CSS/Styling
- Use Tailwind CSS classes when possible
- Follow the existing design patterns
- Ensure responsive design
- Maintain accessibility standards

### File Naming
- Use PascalCase for component files: `ComponentName.jsx`
- Use camelCase for utility files: `utilityFunction.js`
- Use kebab-case for asset files: `image-name.png`

### Component Structure
```jsx
import React from 'react';

const ComponentName = ({ prop1, prop2 }) => {
  // Component logic here
  
  return (
    <div className="component-class">
      {/* JSX content */}
    </div>
  );
};

export default ComponentName;
```

## 🧪 Testing Guidelines

### Before Submitting
- Test your changes on different screen sizes
- Ensure all links work correctly
- Check for console errors
- Verify form submissions work
- Test payment integration (if applicable)

### Testing Checklist
- [ ] Responsive design works on mobile, tablet, and desktop
- [ ] All navigation links function properly
- [ ] Forms submit correctly
- [ ] Images load without errors
- [ ] No console errors or warnings
- [ ] Accessibility standards are met

## 📋 Pull Request Process

### Creating a Pull Request

1. **Update your branch**
   ```bash
   git pull origin main
   ```

2. **Make your changes**
   - Write clear, descriptive commit messages
   - Keep commits focused and atomic
   - Test your changes thoroughly

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Use the provided PR template
   - Describe your changes clearly
   - Include screenshots if UI changes
   - Link related issues

### Pull Request Template

```markdown
## Description
Brief description of the changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] UI/UX improvement
- [ ] Performance improvement

## Testing
- [ ] Tested on mobile
- [ ] Tested on tablet
- [ ] Tested on desktop
- [ ] All links work
- [ ] No console errors

## Screenshots (if applicable)
Add screenshots of UI changes here.

## Checklist
- [ ] Code follows the project's style guidelines
- [ ] Self-review of code has been completed
- [ ] Code has been tested locally
- [ ] Documentation has been updated (if applicable)
```

## 🐛 Bug Reports

### Before Reporting
- Check if the issue has already been reported
- Try to reproduce the issue
- Check browser console for errors

### Bug Report Template

```markdown
## Bug Description
Clear and concise description of the bug.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Environment
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]
- Operating System: [e.g. Windows, macOS, Linux]

## Additional Information
Any additional context, screenshots, or logs.
```

## 💡 Feature Requests

### Feature Request Template

```markdown
## Feature Description
Clear and concise description of the feature.

## Problem Statement
What problem does this feature solve?

## Proposed Solution
How should this feature work?

## Alternative Solutions
Any alternative solutions you've considered.

## Additional Context
Any other context, screenshots, or examples.
```

## 📚 Documentation

### Contributing to Documentation
- Keep documentation up-to-date
- Use clear and concise language
- Include code examples when relevant
- Follow the existing documentation style

### Documentation Areas
- README.md updates
- Component documentation
- API documentation (if applicable)
- Setup instructions
- Deployment guides

## 🏷️ Commit Message Guidelines

### Format
```
type(scope): description

[optional body]

[optional footer]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples
```
feat(contact): add contact form validation
fix(header): resolve mobile menu toggle issue
docs(readme): update installation instructions
style(components): format code according to guidelines
```

## 🤝 Code Review Process

### Review Guidelines
- Be respectful and constructive
- Focus on the code, not the person
- Provide specific, actionable feedback
- Suggest improvements when possible

### Responding to Reviews
- Address all review comments
- Make requested changes
- Ask for clarification if needed
- Thank reviewers for their time

## 📞 Getting Help

### Questions and Support
- Check existing documentation
- Search through existing issues
- Ask questions in discussions
- Contact maintainers if needed

### Communication Channels
- GitHub Issues: For bugs and feature requests
- GitHub Discussions: For questions and general discussion
- Email: For sensitive or private matters

## 🙏 Recognition

Contributors will be recognized in:
- Project README.md
- Release notes
- GitHub contributors list

Thank you for contributing to the Sai Institute website! Your contributions help us provide better educational resources to students. 