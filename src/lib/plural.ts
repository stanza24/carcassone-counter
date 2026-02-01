export const plural = (forms: [string, string, string], n: number): string => {
    switch (true) {
      case n % 10 === 1 && n % 100 !== 11:
        return forms[0];
      case n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20):
        return forms[1];
      default:
        return forms[2];
    }
  };