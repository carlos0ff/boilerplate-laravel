<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;


/**
 *
 */
class FracassadoController extends Controller
{
    /**
     *
     */
    public function index(): Response
    {
        return Inertia::render("fracassado");
    }

    /**
     *
     */
    public function store(Request $request)
    {
        dump($request->all());
    }
}
