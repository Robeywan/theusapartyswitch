/* Permanent U.S. officeholders, by the month each tenure or vacancy began. */
(() => {
  'use strict';

  const presidents = [
    ['1789-04', 'George Washington'],
    ['1797-03', 'John Adams'],
    ['1801-03', 'Thomas Jefferson'],
    ['1809-03', 'James Madison'],
    ['1817-03', 'James Monroe'],
    ['1825-03', 'John Quincy Adams'],
    ['1829-03', 'Andrew Jackson'],
    ['1837-03', 'Martin Van Buren'],
    ['1841-03', 'William Henry Harrison'],
    ['1841-04', 'John Tyler'],
    ['1845-03', 'James K. Polk'],
    ['1849-03', 'Zachary Taylor'],
    ['1850-07', 'Millard Fillmore'],
    ['1853-03', 'Franklin Pierce'],
    ['1857-03', 'James Buchanan'],
    ['1861-03', 'Abraham Lincoln'],
    ['1865-04', 'Andrew Johnson'],
    ['1869-03', 'Ulysses S. Grant'],
    ['1877-03', 'Rutherford B. Hayes'],
    ['1881-03', 'James A. Garfield'],
    ['1881-09', 'Chester A. Arthur'],
    ['1885-03', 'Grover Cleveland'],
    ['1889-03', 'Benjamin Harrison'],
    ['1893-03', 'Grover Cleveland'],
    ['1897-03', 'William McKinley'],
    ['1901-09', 'Theodore Roosevelt'],
    ['1909-03', 'William Howard Taft'],
    ['1913-03', 'Woodrow Wilson'],
    ['1921-03', 'Warren G. Harding'],
    ['1923-08', 'Calvin Coolidge'],
    ['1929-03', 'Herbert Hoover'],
    ['1933-03', 'Franklin D. Roosevelt'],
    ['1945-04', 'Harry S. Truman'],
    ['1953-01', 'Dwight D. Eisenhower'],
    ['1961-01', 'John F. Kennedy'],
    ['1963-11', 'Lyndon B. Johnson'],
    ['1969-01', 'Richard Nixon'],
    ['1974-08', 'Gerald R. Ford'],
    ['1977-01', 'Jimmy Carter'],
    ['1981-01', 'Ronald Reagan'],
    ['1989-01', 'George H. W. Bush'],
    ['1993-01', 'Bill Clinton'],
    ['2001-01', 'George W. Bush'],
    ['2009-01', 'Barack Obama'],
    ['2017-01', 'Donald J. Trump'],
    ['2021-01', 'Joe Biden'],
    ['2025-01', 'Donald J. Trump']
  ];

  const vicePresidents = [
    ['1789-04', 'John Adams'],
    ['1797-03', 'Thomas Jefferson'],
    ['1801-03', 'Aaron Burr'],
    ['1805-03', 'George Clinton'],
    ['1812-04', null],
    ['1813-03', 'Elbridge Gerry'],
    ['1814-11', null],
    ['1817-03', 'Daniel D. Tompkins'],
    ['1825-03', 'John C. Calhoun'],
    ['1832-12', null],
    ['1833-03', 'Martin Van Buren'],
    ['1837-03', 'Richard M. Johnson'],
    ['1841-03', 'John Tyler'],
    ['1841-04', null],
    ['1845-03', 'George M. Dallas'],
    ['1849-03', 'Millard Fillmore'],
    ['1850-07', null],
    ['1853-03', 'William Rufus King'],
    ['1853-04', null],
    ['1857-03', 'John C. Breckinridge'],
    ['1861-03', 'Hannibal Hamlin'],
    ['1865-03', 'Andrew Johnson'],
    ['1865-04', null],
    ['1869-03', 'Schuyler Colfax'],
    ['1873-03', 'Henry Wilson'],
    ['1875-11', null],
    ['1877-03', 'William A. Wheeler'],
    ['1881-03', 'Chester A. Arthur'],
    ['1881-09', null],
    ['1885-03', 'Thomas A. Hendricks'],
    ['1885-11', null],
    ['1889-03', 'Levi P. Morton'],
    ['1893-03', 'Adlai E. Stevenson'],
    ['1897-03', 'Garret A. Hobart'],
    ['1899-11', null],
    ['1901-03', 'Theodore Roosevelt'],
    ['1901-09', null],
    ['1905-03', 'Charles W. Fairbanks'],
    ['1909-03', 'James S. Sherman'],
    ['1912-10', null],
    ['1913-03', 'Thomas R. Marshall'],
    ['1921-03', 'Calvin Coolidge'],
    ['1923-08', null],
    ['1925-03', 'Charles G. Dawes'],
    ['1929-03', 'Charles Curtis'],
    ['1933-03', 'John Nance Garner'],
    ['1941-01', 'Henry A. Wallace'],
    ['1945-01', 'Harry S. Truman'],
    ['1945-04', null],
    ['1949-01', 'Alben W. Barkley'],
    ['1953-01', 'Richard Nixon'],
    ['1961-01', 'Lyndon B. Johnson'],
    ['1963-11', null],
    ['1965-01', 'Hubert H. Humphrey'],
    ['1969-01', 'Spiro T. Agnew'],
    ['1973-10', null],
    ['1973-12', 'Gerald R. Ford'],
    ['1974-08', null],
    ['1974-12', 'Nelson A. Rockefeller'],
    ['1977-01', 'Walter F. Mondale'],
    ['1981-01', 'George H. W. Bush'],
    ['1989-01', 'Dan Quayle'],
    ['1993-01', 'Al Gore'],
    ['2001-01', 'Dick Cheney'],
    ['2009-01', 'Joe Biden'],
    ['2017-01', 'Mike Pence'],
    ['2021-01', 'Kamala Harris'],
    ['2025-01', 'JD Vance']
  ];

  const sources = [
    {
      id: 'OFFICE_PRESIDENTS',
      title: 'U.S. presidents in the census records',
      publisher: 'National Archives',
      kind: 'Official historical record',
      url: 'https://www.archives.gov/research/census/presidents',
      description: 'Lists the presidents and their terms in office, including successions outside regular inaugurations.'
    },
    {
      id: 'OFFICE_VICE_PRESIDENTS',
      title: 'Vice Presidents of the United States',
      publisher: 'United States Senate Historical Office',
      kind: 'Official historical record',
      url: 'https://www.senate.gov/about/officers-staff/vice-presidents.htm',
      description: 'Lists vice presidents, their years of service, and vacancies caused by succession, death or resignation.'
    }
  ];
  const registered = new Set(window.ATLAS_DATA.content.sources.map(source => source.id));
  for (const source of sources) {
    if (registered.has(source.id)) throw new Error('Duplicate officeholder source ' + source.id);
    window.ATLAS_DATA.content.sources.push(source);
  }

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  function during(year, terms) {
    const firstMonth = year + '-01';
    const carried = terms.findLast(([from]) => from < firstMonth);
    const changes = terms.filter(([from]) => from.startsWith(year + '-'));
    return [
      ...(carried ? [{name: carried[1], from: null}] : []),
      ...changes.map(([from, name]) => ({name, from}))
    ];
  }

  function forYear(year) {
    return {
      president: during(year, presidents),
      vicePresident: during(year, vicePresidents),
      sourceIds: sources.map(source => source.id)
    };
  }

  function render(year, escape) {
    const {president, vicePresident} = forYear(year);
    const office = (label, terms) => {
      if (terms.length === 1) {
        return '<div><dt>' + label + '</dt><dd>' + escape(terms[0].name ?? 'Vacant') + '</dd></div>';
      }
      const list = terms.map(({name, from}) => {
        const start = from ? ' <small>(from <time datetime="' + from + '">' + months[Number(from.slice(5)) - 1] + '</time>)</small>' : '';
        return '<li>' + escape(name ?? 'Vacant') + start + '</li>';
      }).join('');
      return '<div><dt>' + label + '</dt><dd><ul>' + list + '</ul></dd></div>';
    };
    return office('President', president) + office('Vice president', vicePresident);
  }

  window.ATLAS_OFFICEHOLDERS = Object.freeze({forYear, render});
})();
