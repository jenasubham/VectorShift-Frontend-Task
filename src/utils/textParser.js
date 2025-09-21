export class TextParser {
  static VARIABLE_REGEX = /\{\{(\s*[a-zA-Z_][a-zA-Z0-9_]*\s*)\}\}/g;

  static extractVariables(text) {
    const variables = new Set();
    let match;
    
    // Reset regex lastIndex to ensure we start from the beginning
    this.VARIABLE_REGEX.lastIndex = 0;
    
    while ((match = this.VARIABLE_REGEX.exec(text)) !== null) {
      const variableName = match[1].trim();
      
      // Validate variable name (JavaScript identifier rules)
      if (this.isValidVariableName(variableName)) {
        variables.add(variableName);
      }
    }
    
    return Array.from(variables);
  }

  static isValidVariableName(name) {
    // Check if it's a valid JavaScript identifier
    const validIdentifierRegex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
    return validIdentifierRegex.test(name) && !this.isReservedWord(name);
  }

  static isReservedWord(word) {
    const reservedWords = [
      'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger',
      'default', 'delete', 'do', 'else', 'export', 'extends', 'finally',
      'for', 'function', 'if', 'import', 'in', 'instanceof', 'new',
      'return', 'super', 'switch', 'this', 'throw', 'try', 'typeof',
      'var', 'void', 'while', 'with', 'yield', 'let', 'static',
      'enum', 'implements', 'interface', 'package', 'private',
      'protected', 'public'
    ];
    return reservedWords.includes(word.toLowerCase());
  }

  static highlightVariables(text) {
    return text.replace(this.VARIABLE_REGEX, (match, variableName) => {
      const trimmedName = variableName.trim();
      if (this.isValidVariableName(trimmedName)) {
        return `<span class="variable-highlight">{{${variableName}}}</span>`;
      }
      return match;
    });
  }

  static calculateTextDimensions(text) {
    const lines = text.split('\n');
    const maxLineLength = Math.max(...lines.map(line => line.length), 10);
    
    // Estimate character width (approximate)
    const charWidth = 8;
    const lineHeight = 20;
    
    const width = Math.max(220, Math.min(500, maxLineLength * charWidth + 80));
    const height = Math.max(120, lines.length * lineHeight + 100);
    
    return { width, height };
  }
}