// lib/convertHandler.ts
export type UnitType = 'gal' | 'L' | 'mi' | 'km' | 'lbs' | 'kg';

export interface ConversionResult {
  initNum: number;
  initUnit: UnitType;
  returnNum: number;
  returnUnit: UnitType;
  string: string;
}

export class ConvertHandler {
  private static unitMap: Record<UnitType, { name: string; conversion: number; opposite: UnitType }> = {
    gal: { name: 'gallons', conversion: 3.78541, opposite: 'L' },
    L: { name: 'liters', conversion: 1/3.78541, opposite: 'gal' },
    mi: { name: 'miles', conversion: 1.60934, opposite: 'km' },
    km: { name: 'kilometers', conversion: 1/1.60934, opposite: 'mi' },
    lbs: { name: 'pounds', conversion: 0.453592, opposite: 'kg' },
    kg: { name: 'kilograms', conversion: 1/0.453592, opposite: 'lbs' }
  };

  static parseNumber(input: string): number | null {
    const numberPart = input.replace(/[a-z]/gi, '').trim();
    
    if (!numberPart) return 1; // Default to 1
    
    // Check for double fractions
    if ((numberPart.match(/\//g) || []).length > 1) {
      return null;
    }

    try {
      // Handle fractions
      if (numberPart.includes('/')) {
        const [numerator, denominator] = numberPart.split('/').map(Number);
        if (denominator === 0 || isNaN(numerator) || isNaN(denominator)) return null;
        return numerator / denominator;
      }
      
      // Handle decimal numbers
      const num = parseFloat(numberPart);
      return isNaN(num) ? null : num;
    } catch {
      return null;
    }
  }

  static parseUnit(input: string): UnitType | null {
    const unitPart = input.replace(/[^a-z]/gi, '').toLowerCase();
    
    if (unitPart === 'l') return 'L'; // Special case for liters
    
    const validUnits: UnitType[] = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const matchedUnit = validUnits.find(unit => 
      unit.toLowerCase() === unitPart.toLowerCase()
    );
    
    return matchedUnit || null;
  }

  static getReturnUnit(initUnit: UnitType): UnitType {
    return this.unitMap[initUnit].opposite;
  }

  static spellOutUnit(unit: UnitType, count: number = 1): string {
    const unitInfo = this.unitMap[unit];
    return count === 1 ? unitInfo.name.slice(0, -1) : unitInfo.name;
  }

  static convert(initNum: number, initUnit: UnitType): number {
    const conversion = this.unitMap[initUnit].conversion;
    const result = initNum * conversion;
    return parseFloat(result.toFixed(5));
  }

  static getString(initNum: number, initUnit: UnitType, returnNum: number, returnUnit: UnitType): string {
    const initUnitName = this.spellOutUnit(initUnit, initNum);
    const returnUnitName = this.spellOutUnit(returnUnit, returnNum);
    
    return `${initNum} ${initUnitName} converts to ${returnNum} ${returnUnitName}`;
  }

  static processInput(input: string): ConversionResult | string {
    const initNum = this.parseNumber(input);
    const initUnit = this.parseUnit(input);

    if (initNum === null && initUnit === null) {
      return 'invalid number and unit';
    }
    
    if (initNum === null) {
      return 'invalid number';
    }
    
    if (initUnit === null) {
      return 'invalid unit';
    }

    const returnUnit = this.getReturnUnit(initUnit);
    const returnNum = this.convert(initNum, initUnit);
    const string = this.getString(initNum, initUnit, returnNum, returnUnit);

    return {
      initNum,
      initUnit,
      returnNum,
      returnUnit,
      string
    };
  }
}