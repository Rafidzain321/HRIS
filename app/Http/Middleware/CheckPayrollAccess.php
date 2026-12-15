<?php

namespace App\Http\Middleware;

use App\Models\Employee;
use App\Models\EmployeePayroll;
use App\Models\Project;
use Closure;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class CheckPayrollAccess
{
    public function handle(Request $request, Closure $next): mixed
    {
        $user = $request->user();
        if ($user?->restrict_payroll) {
            abort(403, 'Akun ini tidak memiliki akses ke Slip Gaji / Data Gaji.');
        }

        // Gaji HO cuma untuk super-admin. Menu Data/Slip Gaji memang disembunyikan di kantor HO,
        // tapi tanpa cek ini halamannya (dan cetak/export slip per ID) tetap bisa dibuka lewat URL.
        if ($user && !$user->hasRole('super-admin')) {
            $hoIds = Project::where('tipe_gaji', 'ho')->pluck('id')->all();

            // Kantor aktif — sama dengan Controller::activeProjectId() yang dipakai halaman Data/Slip Gaji.
            $projectIds = $user->project_ids ? json_decode($user->project_ids, true) : null;
            $aktif = $user->hasRole('viewer')
                ? session('active_project_kode')
                : (is_array($projectIds) && count($projectIds) > 1
                    ? (in_array(session('active_project_kode'), $projectIds) ? session('active_project_kode') : $projectIds[0])
                    : $user->project_id);

            // Karyawan yang dibuka/diubah lewat route ({employee}, {payrollId}) atau ?employee_id=.
            $employeeIds = [];
            $route = $request->route();
            $emp = $route?->parameter('employee');
            if ($emp instanceof Model) $employeeIds[] = $emp->getKey();
            elseif (is_numeric($emp)) $employeeIds[] = $emp;
            if (is_numeric($pid = $route?->parameter('payrollId'))) {
                $employeeIds[] = EmployeePayroll::whereKey($pid)->value('employee_id');
            }
            if (is_numeric($eid = $request->input('employee_id'))) $employeeIds[] = $eid;
            $employeeIds = array_filter($employeeIds);

            if (in_array((int) $aktif, $hoIds, true)
                || ($employeeIds && Employee::withTrashed()->whereIn('id', $employeeIds)->whereIn('project_id', $hoIds)->exists())) {
                abort(403, 'Data gaji HO hanya dapat diakses oleh Super Admin.');
            }
        }

        return $next($request);
    }
}
