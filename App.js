import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [accumulator, setAccumulator] = useState(null);
  const [pendingOperator, setPendingOperator] = useState(null);
  const [overwrite, setOverwrite] = useState(true);

  const inputDigit = (digit) => {
    setDisplay((prev) => {
      if (overwrite || prev === '0') {
        setOverwrite(false);
        return String(digit);
      }
      return prev + String(digit);
    });
  };

  const inputDot = () => {
    setDisplay((prev) => {
      if (overwrite) {
        setOverwrite(false);
        return '0.';
      }
      if (prev.includes('.')) return prev;
      return prev + '.';
    });
  };

  const clearAll = () => {
    setDisplay('0');
    setAccumulator(null);
    setPendingOperator(null);
    setOverwrite(true);
  };

  const toggleSign = () => {
    setDisplay((prev) => (prev.startsWith('-') ? prev.slice(1) : prev === '0' ? '0' : '-' + prev));
  };

  const percent = () => {
    setDisplay((prev) => {
      const value = parseFloat(prev);
      if (Number.isNaN(value)) return prev;
      return String(trimNumber(value / 100));
    });
    setOverwrite(true);
  };

  const trimNumber = (num) => {
    const str = String(num);
    if (!str.includes('e') && str.includes('.')) {
      return parseFloat(str).toString();
    }
    return str;
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (accumulator == null) {
      setAccumulator(inputValue);
    } else if (pendingOperator) {
      const result = calculate(accumulator, inputValue, pendingOperator);
      setAccumulator(result);
      setDisplay(String(result));
    }

    setPendingOperator(nextOperator);
    setOverwrite(true);
  };

  const equals = () => {
    const inputValue = parseFloat(display);
    if (pendingOperator == null || accumulator == null) return;
    const result = calculate(accumulator, inputValue, pendingOperator);
    setDisplay(String(result));
    setAccumulator(null);
    setPendingOperator(null);
    setOverwrite(true);
  };

  const calculate = (left, right, operator) => {
    switch (operator) {
      case '+':
        return trimNumber(left + right);
      case '-':
        return trimNumber(left - right);
      case '×':
        return trimNumber(left * right);
      case '÷':
        if (right === 0) return 'Error';
        return trimNumber(left / right);
      default:
        return right;
    }
  };

  const renderButton = (label, onPress, style) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.displayContainer}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={styles.displayText}>
          {display}
        </Text>
      </View>
      <View style={styles.row}>
        {renderButton('C', clearAll, styles.keyGray)}
        {renderButton('+/-', toggleSign, styles.keyGray)}
        {renderButton('%', percent, styles.keyGray)}
        {renderButton('÷', () => performOperation('÷'), styles.keyOrange)}
      </View>
      <View style={styles.row}>
        {renderButton('7', () => inputDigit(7))}
        {renderButton('8', () => inputDigit(8))}
        {renderButton('9', () => inputDigit(9))}
        {renderButton('×', () => performOperation('×'), styles.keyOrange)}
      </View>
      <View style={styles.row}>
        {renderButton('4', () => inputDigit(4))}
        {renderButton('5', () => inputDigit(5))}
        {renderButton('6', () => inputDigit(6))}
        {renderButton('-', () => performOperation('-'), styles.keyOrange)}
      </View>
      <View style={styles.row}>
        {renderButton('1', () => inputDigit(1))}
        {renderButton('2', () => inputDigit(2))}
        {renderButton('3', () => inputDigit(3))}
        {renderButton('+', () => performOperation('+'), styles.keyOrange)}
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.button, styles.double]} onPress={() => inputDigit(0)}>
          <Text style={styles.buttonText}>0</Text>
        </TouchableOpacity>
        {renderButton('.', inputDot)}
        {renderButton('=', equals, styles.keyOrange)}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingBottom: 24,
    justifyContent: 'flex-end',
  },
  displayContainer: {
    paddingHorizontal: 8,
    marginBottom: 24,
  },
  displayText: {
    color: '#fff',
    fontSize: 72,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#333',
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  double: {
    width: 156,
    alignItems: 'flex-start',
    paddingLeft: 28,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
  },
  keyOrange: {
    backgroundColor: '#ff9f0a',
  },
  keyGray: {
    backgroundColor: '#a5a5a5',
  },
});
