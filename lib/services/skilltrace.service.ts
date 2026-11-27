import { SkillService } from './skill.service';
import { WorkRecordService } from './work-record.service';

export interface GraphNode {
  id: string;
  type: 'worker' | 'work_record' | 'skill' | 'evidence';
  data: {
    label: string;
    sublabel?: string;
    category?: string;
    status?: string;
    strength?: number;
    evidenceCount?: number;
    level?: string;
  };
  position: { x: number; y: number };
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
  style?: { stroke?: string; strokeWidth?: number; strokeDasharray?: string };
}

export class SkillTraceService {
  static async getGraphData(): Promise<{ nodes: GraphNode[]; edges: GraphEdge[] }> {
    const records = await WorkRecordService.getAll();

    // Zero-data policy: If no real work records exist yet, graph starts completely empty at 0
    if (records.length === 0) {
      return { nodes: [], edges: [] };
    }

    const nodes: GraphNode[] = [];
    const edges: GraphEdge[] = [];

    // Central focal node dynamically created from real records
    const latestRecord = records[0];
    const centerNode: GraphNode = {
      id: `center-${latestRecord.id}`,
      type: 'skill',
      data: {
        label: latestRecord.work_title,
        sublabel: latestRecord.work_type || 'Carpentry Task',
        category: 'Carpentry',
        level: latestRecord.record_status === 'verified' ? 'Verified Skill' : 'Logged Work',
        evidenceCount: latestRecord.evidence?.length || 0,
      },
      position: { x: 420, y: 220 },
    };
    nodes.push(centerNode);

    // Dynamic branches for real records
    records.slice(0, 5).forEach((rec, idx) => {
      const recNodeId = `rec-node-${rec.id}`;
      nodes.push({
        id: recNodeId,
        type: 'work_record',
        data: {
          label: rec.work_title,
          sublabel: rec.customer_name || 'Work Record',
          status: rec.record_status,
        },
        position: { x: 60, y: 80 + idx * 100 },
      });

      edges.push({
        id: `edge-${recNodeId}-center`,
        source: recNodeId,
        target: centerNode.id,
        style: { stroke: '#21643D', strokeWidth: 2 },
      });
    });

    return { nodes, edges };
  }
}
