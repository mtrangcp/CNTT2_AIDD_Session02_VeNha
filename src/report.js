/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const counts = new Map();

  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(task.due)) {
      continue;
    }
    const due = Number(task.due.replaceAll('-', ''));
    if (due >= today) {
      continue;
    }
    const trimmed = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const assignee = trimmed || 'Chưa giao';
    counts.set(assignee, (counts.get(assignee) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}
module.exports = { countOverdueByAssignee };
