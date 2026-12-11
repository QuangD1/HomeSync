export function formatDateInput(value) {
  const numbers = value.replace(/\D/g, '').slice(0, 8);

  if (numbers.length <= 2) {
    return numbers;
  }

  if (numbers.length <= 4) {
    return numbers.slice(0, 2) + '-' + numbers.slice(2);
  }

  return (
    numbers.slice(0, 2) + '-' +
    numbers.slice(2, 4) + '-' +
    numbers.slice(4)
  );
}

export function isValidDate(value) {
  if (!/^\d{2}-\d{2}-\d{4}$/.test(value)) {
    return false;
  }

  const [month, day, year] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function getExpirationDate(value) {
  if (!value) {
    return new Date(9999, 11, 31);
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  if (/^\d{2}-\d{2}-\d{4}$/.test(value)) {
    const [month, day, year] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    ) {
      return date;
    }
  }

  return new Date(9999, 11, 31);
}

//Returns if the item is expired or not.
export function isExpired(value) {
    const expirationDate = getExpirationDate(value);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return expirationDate < today;
}