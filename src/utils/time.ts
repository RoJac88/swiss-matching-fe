export function timeAgo(s: number) {
  const units = [
    { limit: 45,     single: "just now"           },
    { limit: 90,     single: "1 minute ago"       },
    { limit: 45*60,  div: 60,  unit: "minute"     },
    { limit: 90*60,  single: "1 hour ago"         },
    { limit: 22*60*60, div: 3600, unit: "hour"   },
    { limit: 36*60*60, single: "yesterday"       },
    { limit: 7*86400,  div: 86400, unit: "day"   },
    { limit: 14*86400, single: "1 week ago"      },
    { limit: 4*7*86400, div: 604800, unit: "week"},
    { limit: 2*30.44*86400, single: "1 month ago"},
    { limit: 12*30.44*86400, div: 2629746, unit: "month" },
    { limit: Infinity, div: 31557600, unit: "year" },
  ];

  for (const { limit, single, div = 1, unit } of units) {
    if (s < limit) {
      if (single) return single;
      const value = Math.round(s / div);
      return `${value} ${unit}${value !== 1 ? "s" : ""} ago`;
    }
  }
  return "a long time ago";
}
