function ProductList({ products, filterText }) {
  // Without useMemo — this runs on EVERY render
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(filterText.toLowerCase())
  );

  // With useMemo — only reruns when products or filterText changes
 

  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

function ProductListWithmemo({ products, filterText }) {
  // Without useMemo — this runs on EVERY render
//   const filtered = products.filter(p =>
//     p.name.toLowerCase().includes(filterText.toLowerCase())
//   );

  // With useMemo — only reruns when products or filterText changes
  const filtered = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [products, filterText]);

  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}