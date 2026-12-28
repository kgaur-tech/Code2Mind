import Link from "next/link";
import { BinarySearchVisualizer } from "@/features/visualization/binary-search-visualizer";

export default function BinarySearchPage() { return <><Link href="/visualization" className="muted" style={{ fontSize: 12 }}>← Visualization studio</Link><div className="eyebrow" style={{ marginTop: 22 }}>SEARCHING · DIVIDE AND CONQUER</div><h1 style={{ fontSize: 31, margin: "7px 0 5px" }}>Binary Search</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 20px" }}>Repeatedly compare the middle value and eliminate half of the remaining range.</p><BinarySearchVisualizer/></>; }
