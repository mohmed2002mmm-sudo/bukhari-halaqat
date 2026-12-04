// دالة مساعدة للحصول على تاريخ اليوم المحلي بصيغة YYYY-MM-DD (توقيت الرياض +03:00)
  function getLocalDateKey(timeZone = 'Asia/Riyadh') {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());

    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    return `${y}-${m}-${d}`;
  }

  // قراءة تحضير طلاب حلقة لتاريخ معين (الافتراضي اليوم المحلي)
  // ملاحظة: لا تُنشئ أي سجلات في قاعدة البيانات؛ من ليس له سجل يأخذ 'present' في واجهة الموقع فقط
  async function getHalaqaStudentsAttendanceForDate({ halaqaId, studentIds = [], recordDate = null }) {
    await requireRole(['supervisor', 'admin', 'monitor', 'teacher']);

    const targetDate = recordDate && isValidDateString(recordDate)
      ? recordDate
      : getLocalDateKey();

    let query = supabaseClient
      .from('attendance')
      .select('person_id, status, record_date, halaqa_id')
      .eq('person_type', 'student')
      .eq('record_date', targetDate);

    if (halaqaId) {
      query = query.eq('halaqa_id', Number(halaqaId));
    }

    if (Array.isArray(studentIds) && studentIds.length > 0) {
      const cleanedIds = studentIds.map((id) => cleanText(id)).filter(Boolean);
      if (cleanedIds.length > 0) {
        query = query.in('person_id', cleanedIds);
      }
    }

    const { data, error } = await query;
    if (error) throw error;

    const statusMap = {};
    (data || []).forEach((row) => {
      if (row && row.person_id) {
        statusMap[String(row.person_id)] = row.status || 'present';
      }
    });

    return {
      recordDate: targetDate,
      statusByStudentId: statusMap,
    };
  }

  // حفظ تحضير طلاب الحلقة دفعة واحدة في جدول attendance بدون إرسال رسائل تلقائية
  async function supervisorMarkHalaqaAttendanceBatch({ halaqaId = null, records = [], recordDate = null }) {
    const profile = await requireRole(['supervisor', 'admin']);

    if (!Array.isArray(records) || records.length === 0) {
      throw new Error('لا توجد بيانات تحضير لحفظها');
    }

    const dateVal = recordDate && isValidDateString(recordDate)
      ? recordDate
      : getLocalDateKey();

    const parsedHalaqaId = halaqaId ? Number(halaqaId) : null;

    const rowsToUpsert = records.map((item) => {
      const cleanStudentId = cleanText(item.studentId);
      if (!cleanStudentId || !isValidAttendanceStatus(item.status)) {
        throw new Error(`بيانات التحضير غير صحيحة للطالب: ${item.studentId || 'غير معروف'}`);
      }

      return {
        record_date: dateVal,
        person_type: 'student',
        person_id: cleanStudentId,
        halaqa_id: item.halaqaId ? Number(item.halaqaId) : parsedHalaqaId,
        status: item.status,
        recorded_by: profile.user_id,
      };
    });

    const { data, error } = await supabaseClient
      .from('attendance')
      .upsert(rowsToUpsert, { onConflict: 'record_date,person_type,person_id' })
      .select('id, record_date, person_id, status');

    if (error) throw error;

    return {
      recordDate: dateVal,
      savedCount: (data || rowsToUpsert).length,
      records: data || rowsToUpsert,
    };
  }
